import { profile } from '../data/profile'
import { Bubbles } from './Bubbles'

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      <Bubbles />
      {/* Soft glow behind the heading. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col justify-center px-5 py-20 sm:px-8">
        <p className="mb-4 font-mono text-sm text-accent">Hi, my name is</p>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">{profile.name}.</h1>
        <p className="mt-3 text-2xl font-semibold text-slate-400 sm:text-4xl">{profile.title}</p>
        <p className="mt-6 max-w-xl text-base sm:text-lg">{profile.tagline}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#about"
            className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:bg-accent/90"
          >
            About me
          </a>
          <a
            href="#projects"
            className="rounded-md border border-line px-5 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
          >
            View my work
          </a>
        </div>
      </div>
    </div>
  )
}
