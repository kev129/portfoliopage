import { profile } from '../data/profile'
import { Bubbles } from './Bubbles'

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      <Bubbles />
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col justify-center px-5 py-20 sm:px-8">
        <p className="mb-4 text-sm font-medium tracking-wide text-accent">Hi, my name is</p>
        <h1 className="text-4xl font-bold tracking-tight text-heading sm:text-6xl">{profile.name}.</h1>
        <p className="mt-3 font-heading text-2xl font-semibold tracking-tight text-muted sm:text-3xl">{profile.titleLead}</p>
        <p className="mt-1 text-lg font-medium text-heading sm:text-2xl">
          {profile.role} at <span className="text-accent">{profile.company}</span>
        </p>
        <p className="mt-6 max-w-xl text-base sm:text-lg">{profile.tagline}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#about"
            className="rounded-md bg-accent px-5 py-3 text-sm font-semibold text-on-accent transition hover:bg-accent/90"
          >
            About me
          </a>
          <a
            href="#projects"
            className="rounded-md border border-line px-5 py-3 text-sm font-semibold text-heading transition hover:border-accent hover:text-accent"
          >
            View my work
          </a>
        </div>
      </div>
    </div>
  )
}
