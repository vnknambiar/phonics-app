import { motion } from 'motion/react'
import { useRef, useState, type PointerEvent } from 'react'
import { useNavigate } from 'react-router'
import { BigButton } from '../../components/BigButton'
import { Caption } from '../../components/Caption'
import { PlayIcon } from '../../components/icons'
import { Mascot } from '../../components/Mascot'
import { SkyScene } from '../../components/SkyScene'
import { SpeechBubble } from '../../components/SpeechBubble'
import { line } from '../../lib/clips'
import { loadProgress } from '../../lib/progress'
import { playChime } from '../../lib/sfx'
import { useVoice } from '../../lib/useVoice'
import { BouncyTitle } from './BouncyTitle'

const GREETING = [line('welcomeHello'), line('welcomeMithu'), line('welcomeTogether'), line('welcomeTapPlay')]
const MITHU_CHEERS = [line('mithuHelloHello'), line('mithuLetsPlay'), line('mithuWow')]

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

export function WelcomePage() {
  const navigate = useNavigate()
  const voice = useVoice()
  const [cheer, setCheer] = useState(0)
  const [greeted, setGreeted] = useState(false)
  const [kites] = useState(() => loadProgress().lettersDone)
  const leaving = useRef(false)

  // Browsers only allow sound after the first tap, so the greeting starts
  // on the first tap anywhere (Mithu and the Play button have their own lines).
  const handleFirstTap = (event: PointerEvent<HTMLElement>) => {
    if (greeted) return
    if ((event.target as Element).closest('[data-no-greet]')) return
    setGreeted(true)
    void voice.say(GREETING)
  }

  const tapMithu = () => {
    setCheer((count) => count + 1)
    if (!greeted) {
      setGreeted(true)
      void voice.say([line('mithuHello'), ...GREETING])
    } else {
      void voice.say(MITHU_CHEERS[cheer % MITHU_CHEERS.length])
    }
  }

  const play = async () => {
    if (leaving.current) return
    leaving.current = true
    setGreeted(true)
    playChime()
    setCheer((count) => count + 1)
    await Promise.race([voice.say(line('letsGo')), wait(1200)])
    navigate('/map')
  }

  return (
    <main className="relative h-dvh w-full overflow-hidden" onPointerDown={handleFirstTap}>
      <SkyScene kites={kites} />

      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-evenly px-4 pt-[max(env(safe-area-inset-top),1rem)] pb-[max(env(safe-area-inset-bottom),13dvh)] short:flex-row short:justify-center short:gap-[4vw] short:pb-[max(env(safe-area-inset-bottom),1rem)]">
        {/* Mithu */}
        <div className="pointer-events-auto relative order-2 short:order-1">
          <SpeechBubble text={voice.mithuLine} />
          {!greeted && <TapHint />}
          <button
            type="button"
            data-no-greet
            onClick={tapMithu}
            aria-label="Say hello to Mithu"
            className="relative block rounded-full"
          >
            <Mascot
              talking={voice.mithuTalking}
              cheer={cheer}
              className="w-[min(62vw,32dvh,24rem)] short:w-[min(32vw,50dvh)]"
            />
          </button>
        </div>

        {/* On a phone held upright these sit above and below Mithu; sideways, they stack beside him. */}
        <div className="contents short:order-2 short:flex short:flex-col short:items-center short:gap-[5dvh]">
          <div className="pointer-events-auto order-1">
            <BouncyTitle />
          </div>
          <BigButton
            label="Let's play"
            icon={<PlayIcon className="size-[62%]" />}
            onClick={play}
            pulse={!voice.talking}
            className="pointer-events-auto order-3"
          />
        </div>
      </div>

      <Caption text={voice.caption} />
    </main>
  )
}

/** A soft glowing ring behind Mithu that says "tap me" without words. */
function TapHint() {
  return (
    <motion.span
      aria-hidden="true"
      className="absolute top-[47%] left-1/2 aspect-square w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/45"
      animate={{ scale: [0.85, 1.05, 0.85], opacity: [0.5, 0.9, 0.5] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}
