import { useRef, type ComponentPropsWithoutRef } from 'react'
import { useInView } from 'motion/react'

export function WorkflowDiagram(props: ComponentPropsWithoutRef<'figure'> & { 'data-chapter'?: string }) {
  const figure = useRef<HTMLElement>(null)
  const visible = useInView(figure, { once: true, amount: 0.35 })

  return <figure {...props} ref={figure} data-diagram-played={visible} />
}
