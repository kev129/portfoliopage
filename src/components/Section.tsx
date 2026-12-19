import type { ReactNode } from 'react'

type Props = { id: string; title: string; children: ReactNode; className?: string }

export function Section({ id, title, children, className = '' }: Props) {
  return (
    <section id={id} className={`mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-24 ${className}`}>
      <h2 className="mb-10 flex items-center gap-4 text-2xl font-semibold text-heading sm:text-3xl">
        {title}
        <span className="h-px flex-1 bg-line" aria-hidden />
      </h2>
      {children}
    </section>
  )
}
