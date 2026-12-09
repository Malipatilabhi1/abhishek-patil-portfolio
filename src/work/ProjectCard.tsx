import { Link } from 'react-router'
import { formatPeriod, type Project } from '../content'
import { ArrowIcon } from '../icons'
import { ProjectVisual } from './ProjectVisual'
import { TechChips } from './TechChips'
import { projectBadge, type WorkLocationState } from './workModel'

type ProjectCardProps = {
  project: Project
  /** Position in the visible list (0-based) and its length, for the "01 / 05" counter. */
  index: number
  total: number
  /** Current ?query on /work, carried to the case study for its back link. */
  from: string
  /** Artwork on top at every width (the Home grid), instead of side by side. */
  compact?: boolean
}

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * One link per card (stretched over the whole card), so keyboard users get a
 * single tab stop. Artwork on the left, details on the right from 768px up.
 */
export function ProjectCard({ project, index, total, from, compact = false }: ProjectCardProps) {
  const state: WorkLocationState = { from }
  const Heading = compact ? 'h3' : 'h2'

  return (
    <article className={compact ? 'project-card project-card-compact' : 'project-card'}>
      <div className="project-card-media">
        <ProjectVisual project={project} />
        <p className="project-badge">{projectBadge(project)}</p>
      </div>
      <div className="project-card-body">
        <p className="project-count" aria-hidden="true">
          <span>{pad(index + 1)}</span> / {pad(total)}
        </p>
        <p className="eyebrow">{project.subtitle}</p>
        <Heading className="project-card-title">
          <Link className="project-link" to={`/work/${project.slug}`} state={state}>{project.title}</Link>
        </Heading>
        <p className="project-card-summary">{project.summary}</p>
        <TechChips items={project.tech} />
        <div className="project-card-foot">
          <p className="project-card-meta">
            {project.org ?? 'Personal project'}
            <span aria-hidden="true"> · </span>
            <span className="sr-only">, </span>
            {formatPeriod(project.period.start, project.period.end)}
          </p>
          <span className="project-card-cta" aria-hidden="true">
            Case study
            <ArrowIcon className="project-arrow" />
          </span>
        </div>
      </div>
    </article>
  )
}
