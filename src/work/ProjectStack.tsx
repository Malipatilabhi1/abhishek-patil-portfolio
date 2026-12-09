import { useLayoutEffect, useRef, type CSSProperties, type Ref } from 'react'
import { AnimatePresence, motion, useIsPresent, useMotionValue, useTransform, type MotionValue } from 'motion/react'
import { scroll } from 'motion'
import type { Project } from '../content'
import { queries, useMediaQuery } from '../useMediaQuery'
import { ProjectCard } from './ProjectCard'

/** Keep in sync with the sticky media query under "Work: stacking cards" in index.css. */
const STACKING = '(min-width: 900px) and (min-height: 640px)'
const filterEase = [0.22, 1, 0.36, 1] as const

type StackItemProps = {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
  /** Shrink and dim as later cards slide over this one. */
  recede: boolean
  reduceMotion: boolean
  from: string
  ref?: Ref<HTMLLIElement>
}

function StackItem({ project, index, total, progress, recede, reduceMotion, from, ref }: StackItemProps) {
  const present = useIsPresent()
  const covered = total - 1 - index
  const range = [index / total, 1]
  const scale = useTransform(progress, range, [1, 1 - covered * 0.032])
  const shade = useTransform(progress, range, [0, Math.min(0.32, covered * 0.13)])

  return (
    <motion.li className="stack-item" ref={ref} style={{ '--i': index } as CSSProperties}
      inert={!present} aria-hidden={present ? undefined : true}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: reduceMotion ? 1 : 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.16, ease: filterEase }}>
      <motion.div layout={reduceMotion ? false : 'position'} transition={{ layout: { duration: 0.24, ease: filterEase } }}>
        <motion.div className="stack-card" style={recede ? { scale } : undefined}>
          <ProjectCard project={project} index={index} total={total} from={from} />
          {recede && covered > 0 && <motion.div className="stack-shade" style={{ opacity: shade }} aria-hidden="true" />}
        </motion.div>
      </motion.div>
    </motion.li>
  )
}

/**
 * Projects as a deck: on large screens each card sticks near the top and the next
 * one slides over it while the earlier cards shrink and dim. Filter movement
 * belongs to a separate layer from sticky positioning and scroll scaling.
 */
export function ProjectStack({ projects, from }: { projects: readonly Project[]; from: string }) {
  const list = useRef<HTMLOListElement>(null)
  const stacking = useMediaQuery(STACKING)
  const reduceMotion = useMediaQuery(queries.reducedMotion)
  const recede = stacking && !reduceMotion
  const progress = useMotionValue(0)

  useLayoutEffect(() => {
    if (!recede || !list.current) return
    // Remeasure after each filter change, including history navigation.
    return scroll((value) => progress.set(value), {
      target: list.current,
      offset: ['start start', 'end end'],
    })
  }, [recede, from, progress])

  return (
    <ol className="stack" ref={list}>
      <AnimatePresence mode="popLayout" initial={false}>
        {projects.map((project, index) => (
          <StackItem
            key={project.slug}
            project={project}
            index={index}
            total={projects.length}
            progress={progress}
            recede={recede}
            reduceMotion={reduceMotion}
            from={from}
          />
        ))}
      </AnimatePresence>
    </ol>
  )
}
