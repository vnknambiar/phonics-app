#!/usr/bin/env python3
"""
Makes stand-in audio for every clip in docs/audio-script.csv, using the
Kokoro voice model (Apache 2.0 licence), until Priyanka's recordings arrive.

    python3 scripts/generate-voice.py --model ~/kokoro            # make missing clips
    python3 scripts/generate-voice.py --model ~/kokoro --only Ls3  # remake chosen clips

The model folder must hold kokoro-v1.0.onnx and voices-v1.0.bin from
https://github.com/thewh1teagle/kokoro-onnx/releases (tag model-files-v1.0).
Needs: pip install kokoro-onnx soundfile scipy, and ffmpeg with rubberband.

Existing files are never overwritten unless named with --only, so Priyanka's
real recordings are safe once they are in place.

Letter sounds are the weak spot of any voice model: it adds an "uh" to
consonants. So s, t, p and the other consonants are cut out of whole words
(and s is extended with matching hiss), and vowels are cut from the middle of
words and gently stretched. They are stand-ins only.
"""
import argparse
import csv
import os
import subprocess
import tempfile

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

VOICE, LANG, SPEED, SR = "bf_emma", "en-gb", 0.95, 24000
MITHU_PITCH = 1.19  # three semitones higher: Mithu's brighter voice
HOP = int(SR * 0.005)
WIN = int(SR * 0.02)

# Fix how the model pronounces names.
PHONEME_FIXES = {"mˈɪθuː": "mˈɪtuː"}

# Lines that contain letter sounds: spoken parts are joined with real sound clips.
SPLICES = {
    "Ls3": [("sound", "s", "long"), ("gap", 0.15), ("sound", "s", "long"), ("gap", 0.25), ("text", "said Sona, so sleepy.")],
    "Lt2": [("text", "Drip, drip went the tap."), ("gap", 0.3), ("sound", "t", "short"), ("gap", 0.35),
            ("sound", "t", "short"), ("gap", 0.35), ("sound", "t", "short")],
}

# Where each sound is cut from: (phonemes of a word, which part).
CONSONANT_SOURCES = {"t": "tæp", "p": "pæn", "k": "kæt", "b": "bʌs", "c": "kæt", "ck": "kæt"}
VOWEL_SOURCES = {"a": "tæp", "i": "pɪːt", "u": "tʌp", "e": "pɛt", "o": "tɒp"}


class Voice:
    def __init__(self, model_dir):
        self.k = Kokoro(os.path.join(model_dir, "kokoro-v1.0.onnx"), os.path.join(model_dir, "voices-v1.0.bin"))
        self.cache = {}

    def phonemes(self, text):
        p = self.k.tokenizer.phonemize(text, LANG)
        for wrong, right in PHONEME_FIXES.items():
            p = p.replace(wrong, right)
        return p

    def say(self, text):
        audio, _ = self.k.create(self.phonemes(text), voice=VOICE, speed=SPEED, lang=LANG, is_phonemes=True)
        return audio.astype(np.float32)

    def raw(self, phonemes):
        if phonemes not in self.cache:
            audio, _ = self.k.create(phonemes, voice=VOICE, speed=0.85, lang=LANG, is_phonemes=True)
            self.cache[phonemes] = audio.astype(np.float32)
        return self.cache[phonemes]


# ---------- measuring ----------

def frame_features(a):
    rows = []
    for i in range(0, len(a) - WIN, HOP):
        f = a[i:i + WIN]
        rms = float(np.sqrt((f ** 2).mean()))
        spec = np.abs(np.fft.rfft(f * np.hanning(WIN))) ** 2
        freqs = np.fft.rfftfreq(WIN, 1 / SR)
        low = spec[freqs < 600].sum() / (spec.sum() + 1e-12)
        ac = np.correlate(f, f, "full")[WIN - 1:]
        ac /= ac[0] + 1e-9
        voiced = ac[int(SR / 450):int(SR / 120)].max() > 0.5 and rms > 0.01
        rows.append((i, rms, low, voiced))
    return rows


def vowel_span(a):
    """Start and end (samples) of the first long voiced, vowel-like run."""
    rows = frame_features(a)
    run = []
    for i, rms, low, voiced in rows:
        if voiced and low < 0.85:
            run.append(i)
        elif len(run) >= 8:
            break
        else:
            run = []
    if len(run) < 8:
        raise RuntimeError("no vowel found")
    return run[0], run[-1] + WIN


def nasal_span(a):
    """The voiced, low-pitched-energy run after the vowel (an n or m)."""
    _, vowel_end = vowel_span(a)
    rows = [r for r in frame_features(a) if r[0] >= vowel_end - WIN]
    span = [i for i, rms, low, voiced in rows if voiced and low >= 0.85]
    if len(span) < 6:
        raise RuntimeError("no nasal found")
    return span[0], span[-1] + WIN


# ---------- shaping ----------

def fade(a, fade_in=0.01, fade_out=0.03):
    a = a.copy()
    n_in, n_out = int(SR * fade_in), int(SR * fade_out)
    if n_in:
        a[:n_in] *= np.linspace(0, 1, n_in)
    if n_out:
        a[-n_out:] *= np.linspace(1, 0, n_out)
    return a


def stretch(a, seconds):
    with tempfile.TemporaryDirectory() as d:
        src, dst = os.path.join(d, "in.wav"), os.path.join(d, "out.wav")
        sf.write(src, a, SR)
        tempo = (len(a) / SR) / seconds
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-af", f"rubberband=tempo={tempo:.4f}", dst], check=True)
        out, _ = sf.read(dst, dtype="float32")
    return out


def hiss_like(sample, seconds):
    """New hiss with the same colour as a real /s/, any length."""
    spectrum = np.abs(np.fft.rfft(sample * np.hanning(len(sample))))
    kernel = np.fft.irfft(spectrum)
    kernel = np.roll(kernel, len(kernel) // 2) * np.hanning(len(kernel))
    noise = np.random.default_rng(7).standard_normal(int(SR * seconds) + len(kernel))
    shaped = np.convolve(noise, kernel, mode="valid")[: int(SR * seconds)]
    return fade(shaped.astype(np.float32), 0.04, 0.08)


def loudness(a, target_rms=0.1, peak=0.85):
    active = a[np.abs(a) > 0.005]
    rms = np.sqrt((active ** 2).mean()) if len(active) else 1e-6
    a = a * (target_rms / max(rms, 1e-6))
    top = np.abs(a).max()
    return a * (peak / top) if top > peak else a


def gap(seconds):
    return np.zeros(int(SR * seconds), dtype=np.float32)


# ---------- letter sounds ----------

def letter_sound(voice, letter, length="short"):
    if letter == "s":
        word = voice.raw("sʌn")
        start, _ = vowel_span(word)
        sample = word[max(0, start - int(SR * 0.09)): start - int(SR * 0.015)]
        return hiss_like(sample, 1.5 if length == "long" else 0.35)
    if letter in CONSONANT_SOURCES:
        word = voice.raw(CONSONANT_SOURCES[letter])
        start, _ = vowel_span(word)
        before = 0.05 if letter == "b" else 0.07
        burst = word[max(0, start - int(SR * before)): start - int(SR * 0.004)]
        return np.concatenate([gap(0.05), fade(burst, 0.003, 0.012), gap(0.05)])
    if letter in ("n", "m"):
        word = voice.raw("pæn")
        a, b = nasal_span(word)
        core = word[a + (b - a) // 6: b - (b - a) // 6]
        return fade(stretch(core, 1.4 if length == "long" else 0.4), 0.03, 0.08)
    if letter in VOWEL_SOURCES:
        word = voice.raw(VOWEL_SOURCES[letter])
        a, b = vowel_span(word)
        trim = (b - a) // (10 if letter == "i" else 5)  # i is a very short vowel, so keep more of it
        core = word[a + trim: b - trim]
        return fade(stretch(core, 1.4 if length == "long" else 0.3), 0.03, 0.08)
    raise ValueError(f"no recipe for the sound {letter!r}")


# ---------- one clip ----------

def make_clip(voice, row):
    code, section, text = row["id"], row["section"], row["text"]
    if code in SPLICES:
        parts = []
        for part in SPLICES[code]:
            if part[0] == "gap":
                parts.append(gap(part[1]))
            elif part[0] == "sound":
                parts.append(loudness(letter_sound(voice, part[1], part[2]), 0.07))
            else:
                parts.append(loudness(voice.say(part[1])))
        return np.concatenate(parts)
    if section == "Letter sounds":
        letter, length = text[1], ("long" if "long" in text else "short")
        return letter_sound(voice, letter, length)
    if section == "Mithu Talk":
        sounds = [s.strip() for s in text.split("…")]
        parts = []
        for s in sounds:
            parts += [loudness(letter_sound(voice, s, "short"), 0.08), gap(0.45)]
        return np.concatenate([gap(0.1), *parts])
    return voice.say(text if text.endswith(("!", ".", "?", "…")) else f"{text}.")


def save(audio, path, mithu):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    audio = loudness(audio)
    with tempfile.TemporaryDirectory() as d:
        wav = os.path.join(d, "clip.wav")
        sf.write(wav, audio, SR)
        filters = ["highpass=f=70"]
        if mithu:
            filters.insert(0, f"rubberband=pitch={MITHU_PITCH}")
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", ",".join(filters), "-ac", "1", "-ar", "24000", "-b:a", "64k", path],
            check=True,
        )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--model", required=True, help="folder with kokoro-v1.0.onnx and voices-v1.0.bin")
    parser.add_argument("--only", default="", help="comma-separated clip codes to remake")
    args = parser.parse_args()
    only = {c.strip() for c in args.only.split(",") if c.strip()}

    voice = Voice(args.model)
    made = 0
    with open("docs/audio-script.csv", newline="") as f:
        for row in csv.DictReader(f):
            path = row["file"]
            if only and row["id"] not in only:
                continue
            if not only and os.path.exists(path):
                continue
            audio = make_clip(voice, row)
            save(audio, path, mithu=row["speaker"].startswith("Mithu"))
            made += 1
            print(f"{row['id']:5} {path}")
    print(f"Made {made} clips.")


if __name__ == "__main__":
    main()
