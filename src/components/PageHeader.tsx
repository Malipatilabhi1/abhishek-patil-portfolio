import type { ReactNode } from 'react'

type PageHeaderProps = {
  title: string
  eyebrow?: string
  intro?: string
  /** Optional content rendered under the intro (actions, meta, placeholders). */
  children?: ReactNode
  /** Heading id; Page-level landmarks can point at it with aria-labelledby. */
  id?: string
}

export function PageHeader({ title, eyebrow, intro, children, id = 'page-heading' }: PageHeaderProps) {
  return (
    <header className="page-header">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 id={id} className="page-title">{title}</h1>
      {intro && <p className="page-intro">{intro}</p>}
      {children && <div className="page-header-extra">{children}</div>}
    </header>
  )
}
