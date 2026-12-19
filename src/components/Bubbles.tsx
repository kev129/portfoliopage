import type { CSSProperties } from 'react'

// Rising glowing bubbles from the original site's hero, rebuilt as a component.
// Each number is a speed factor: animation lasts 120s / n, so bigger = faster.
// --d starts each bubble part-way through its rise, so the hero is full on first load.
const speeds = [11, 12, 24, 10, 14, 23, 18, 16, 19, 20, 22, 25, 15, 13, 26, 17, 13, 28, 11, 12, 24, 10, 14, 23, 18, 16, 19, 20]

export function Bubbles() {
  return (
    <div aria-hidden className="bubbles pointer-events-none absolute inset-0 flex justify-between overflow-hidden px-2">
      {speeds.map((s, i) => (
        // Second half only shows from sm up, so phones get a lighter animation.
        <span key={i} style={{ '--i': s, '--d': (i * 7) % 11 } as CSSProperties} className={i >= speeds.length / 2 ? 'hidden sm:block' : ''} />
      ))}
    </div>
  )
}
