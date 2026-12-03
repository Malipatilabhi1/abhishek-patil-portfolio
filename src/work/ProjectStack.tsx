import { useRef, type CSSProperties } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import type { Project } from '../content'
import { queries, useMediaQuery } from '../useMediaQuery'
import { ProjectCard } from './ProjectCard'

/** Keep in sync with the sticky media query under "Work: stacking cards" in index.css. */
const STACKING = '(min-width: 900px) and (min-height: 640px)'

type StackItemProps = {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
  /** Shrink and dim as later cards slide over this one. */
  recede: boolean
  from: string
}

function StackItem({ project, index, total, progress, recede, from }: StackItemProps) {
  const covered = total - 1 - index
  const range = [index / total, 1]
  const scale = useTransform(progress, range, [1, 1 - covered * 0.04])
  const shade = useTransform(progress, range, [0, Math.min(0.55, covered * 0.22)])

  return (
    <li className="stack-item" style={{ '--i': index } as CSSProperties}>
      <motion.div className="stack-card" style={recede ? { scale } : undefined}>
        <ProjectCard project={project} index={index} total={total} from={from} />
        {recede && covered > 0 && <motion.div className="stack-shade" style={{ opacity: shade }} aria-hidden="true" />}
      </motion.div>
    </li>
  )
}

/**
 * Projects as a deck: on large screens each card sticks near the top and the next
 * one slides over it while the earlier cards shrink and dim. Small or short
 * screens, and reduced motion (no shrinking), get a plain list.
 */
export function ProjectStack({ projects, from }: { projects: readonly Project[]; from: string }) {
  const list = useRef<HTMLOListElement>(null)
  const stacking = useMediaQuery(STACKING)
  const reduceMotion = useMediaQuery(queries.reducedMotion)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start start', 'end end'] })

  return (
    <ol className="stack" ref={list}>
      {projects.map((project, index) => (
        <StackItem
          key={project.slug}
          project={project}
          index={index}
          total={projects.length}
          progress={scrollYProgress}
          recede={stacking && !reduceMotion}
          from={from}
        />
      ))}
    </ol>
  )
}
