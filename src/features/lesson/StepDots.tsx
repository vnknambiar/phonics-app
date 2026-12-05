/** A row of dots showing how far through the lesson the child is. */
export function StepDots({ count, current }: { count: number; current: number }) {
  return (
    <ol className="flex items-center gap-2" aria-label={`Step ${current + 1} of ${count}`}>
      {Array.from({ length: count }, (_, i) => (
        <li
          key={i}
          className={`rounded-full transition-all ${
            i < current ? 'size-3.5 bg-mango' : i === current ? 'size-5 bg-white ring-4 ring-mango' : 'size-3.5 bg-white/70'
          }`}
        />
      ))}
    </ol>
  )
}
