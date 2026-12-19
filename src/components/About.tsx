import { asset } from '../asset'
import { profile } from '../data/profile'
import { Section } from './Section'

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_16rem]">
        <div className="space-y-4 text-base leading-relaxed sm:text-lg">
          {profile.about.map((p, i) =>
            i === profile.about.length - 1 ? (
              <p key={i}>
                {p}{' '}
                <a href={profile.speakOutUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                  Watch the talk.
                </a>
              </p>
            ) : (
              <p key={i}>{p}</p>
            ),
          )}
          <blockquote className="border-l-2 border-accent-warm pl-4 italic text-slate-400">“{profile.quote}”</blockquote>
        </div>
        <img
          src={asset(profile.photo)}
          alt={`Portrait of ${profile.name}`}
          width={480}
          height={480}
          loading="lazy"
          className="mx-auto w-48 rounded-2xl border border-line object-cover sm:w-64 md:order-none"
        />
      </div>
    </Section>
  )
}
