import { profile } from '../data/profile'
import { Section } from './Section'

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="max-w-xl">
        <p className="text-base sm:text-lg">
          I’m open to software and data engineering roles and interesting projects. The quickest way to reach me is email.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block rounded-md bg-accent px-6 py-3 text-sm font-semibold text-on-accent hover:bg-accent/90"
        >
          Say hello
        </a>
        <div className="mt-8 flex gap-6 text-sm">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
            GitHub ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
            LinkedIn ↗
          </a>
        </div>
      </div>
    </Section>
  )
}
