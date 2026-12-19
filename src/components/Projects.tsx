import { asset } from '../asset'
import { projects, type Project } from '../data/projects'
import { Section } from './Section'

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-line bg-panel transition duration-200 hover:border-accent/60 motion-safe:hover:-translate-y-1">
      {project.image ? (
        <img
          src={asset(project.image)}
          alt={`Screenshot of ${project.name}`}
          loading="lazy"
          className="aspect-video w-full border-b border-line object-cover object-top"
        />
      ) : (
        <div aria-hidden className="flex aspect-video items-center justify-center border-b border-line bg-gradient-to-br from-panel to-line">
          <span className="font-heading text-3xl font-bold text-accent/70">{project.name}</span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-heading">{project.name}</h3>
        <p className="mt-2 text-sm">{project.pitch}</p>

        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted">
          {project.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        {project.note && <p className="mt-3 text-xs text-accent-warm">{project.note}</p>}

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((s) => (
            <li key={s} className="rounded-sm bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-5 text-sm font-medium">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-heading hover:text-accent">
              {l.label} ↗
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <Section id="projects" title="Personal projects">
      {/* Grid wraps naturally, so adding a project never breaks the layout. */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </Section>
  )
}
