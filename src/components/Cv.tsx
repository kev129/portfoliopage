import { asset } from '../asset'
import { achievements, education, experience, skills, summary, type CvEntry } from '../data/cv'
import { profile } from '../data/profile'
import { Section } from './Section'

function Timeline({ heading, entries }: { heading: string; entries: CvEntry[] }) {
  return (
    <div>
      <h3 className="mb-4 font-heading text-sm uppercase tracking-wider text-accent">{heading}</h3>
      <ol className="space-y-6 border-l border-line pl-5">
        {entries.map((e) => (
          <li key={e.title} className="relative">
            <span aria-hidden className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
            <p className="text-xs text-subtle">{e.dates}</p>
            <p className="font-semibold text-heading">{e.title}</p>
            <p className="text-sm text-muted">{e.org}</p>
            {e.intro && <p className="mt-2 text-sm italic text-muted">{e.intro}</p>}
            {e.points.length > 0 && (
              <ul className="mt-2 max-w-3xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
            {e.stack && <p className="mt-2 font-mono text-xs text-muted">Stack: {e.stack}</p>}
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Cv() {
  return (
    <Section id="cv" title="CV">
      <div className="mb-10 flex flex-wrap gap-3">
        <a
          href={asset(profile.cvPdf)}
          download="Kevin Nguyen CV.pdf"
          className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-on-accent hover:bg-accent/90"
        >
          Download PDF
        </a>
        <a
          href={asset(profile.cvPdf)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-line px-4 py-2 text-sm font-semibold text-heading hover:border-accent hover:text-accent"
        >
          Open PDF ↗
        </a>
      </div>

      <p className="mb-12 max-w-3xl text-base leading-relaxed sm:text-lg">{summary}</p>

      <Timeline heading="Experience" entries={experience} />

      <div className="mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
        <Timeline heading="Education" entries={education} />
        <div>
          <h3 className="mb-4 font-heading text-sm uppercase tracking-wider text-accent">Skills</h3>
          <dl className="space-y-3">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="text-sm font-semibold text-heading">{s.group}</dt>
                <dd className="text-sm">{s.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3 className="mb-4 font-heading text-sm uppercase tracking-wider text-accent">Achievements</h3>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
