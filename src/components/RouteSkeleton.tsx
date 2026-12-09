import type { CSSProperties, ReactNode } from 'react'
import { home } from '../content.ts'

const pageKinds = {
  '/': 'home',
  '/work': 'work',
  '/about': 'about',
  '/experience': 'experience',
  '/contact': 'contact',
} as const

type SkeletonKind = typeof pageKinds[keyof typeof pageKinds] | 'project' | 'page'

function kindFor(pathname: string): SkeletonKind {
  const path = (pathname.replace(/\/+$/, '') || '/').toLowerCase()
  return pageKinds[path as keyof typeof pageKinds] ?? (path.startsWith('/work/') ? 'project' : 'page')
}

function Shape({ width, className = '' }: { width?: string; className?: string }) {
  const style = width ? { '--skeleton-width': width } as CSSProperties : undefined
  return <span className={`skeleton-shape ${className}`} style={style} />
}

function Lines({ widths }: { widths: readonly string[] }) {
  return <div className="skeleton-lines">{widths.map((width, index) => <Shape key={index} width={width} />)}</div>
}

function Header({ kind }: { kind: SkeletonKind }) {
  return (
    <div className="page-header">
      <Shape className="skeleton-eyebrow" />
      <Shape className={`skeleton-title skeleton-title-${kind}`} />
      <div className="page-intro skeleton-intro"><Lines widths={['100%', '74%']} /></div>
    </div>
  )
}

function HomeSkeleton() {
  return (
    <div className="hero">
      <div className="hero-grid site-width">
        <div className="hero-copy">
          <Shape className="status-pill skeleton-status" />
          <div className="hero-name skeleton-home-name"><Shape width="51%" /><Shape width="98%" /></div>
          <Shape className="hero-role skeleton-home-role" />
          <div className="hero-headline"><Lines widths={['85%', '98%']} /></div>
          <div className="hero-description"><Lines widths={['100%', '92%', '78%']} /></div>
          <div className="hero-actions">
            <Shape className="skeleton-action" />
            <Shape className="skeleton-action" />
          </div>
        </div>
        <div className="hero-visual-wrap">
          <div className="hero-visual skeleton-hero-visual">
            <div className="visual-glow" />
            <div className="visual-stand-in" data-visible="true"><span>A</span></div>
            <Shape className="skeleton-code" />
          </div>
        </div>
        <div className="hero-support">
          <div className="social-icons hero-social">
            {[1, 2, 3].map((item) => <Shape key={item} className="skeleton-icon" />)}
          </div>
          <div className="hero-stack"><Shape className="skeleton-pills" /></div>
        </div>
      </div>
    </div>
  )
}

function WorkSkeleton() {
  return (
    <>
      <div className="filter-bar">
        {[75, 111, 124, 114].map((width) => <Shape key={width} width={`${width}px`} className="skeleton-filter" />)}
      </div>
      <div className="stack">
        {[1, 2].map((item) => (
          <div key={item} className="project-card">
            <div className="project-card-media"><Shape className="skeleton-project-art" /></div>
            <div className="project-card-body skeleton-card-body">
              <Shape width="42%" />
              <Shape width="58%" className="skeleton-subheading" />
              <Lines widths={['96%', '75%']} />
              <Shape width="65%" className="skeleton-pills" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function ProjectSkeleton({ pathname }: { pathname: string }) {
  const fields = pathname.toLowerCase().replace(/\/+$/, '').endsWith('/portfolio') ? 3 : 4
  return (
    <>
      <div className="case-meta">
        {Array.from({ length: fields }, (_, index) => <Lines key={index} widths={['50%', '79%']} />)}
      </div>
      <div className="case-body">
        <div><Shape width="22%" className="skeleton-subheading" /><Lines widths={['100%', '93%', '64%']} /></div>
        <div><Shape width="36%" className="skeleton-subheading" /><Lines widths={['92%', '76%']} /></div>
      </div>
    </>
  )
}

function AboutSkeleton() {
  return (
    <div className="section">
      <div className="section-heading"><Shape className="skeleton-eyebrow" /><Shape width="160px" className="skeleton-subheading" /></div>
      <div className="story-grid">
        <div className="story-portrait"><Shape className="portrait-photo skeleton-portrait" /></div>
        <div className="story-text"><Lines widths={['100%', '93%', '75%', '100%', '88%', '60%']} /></div>
      </div>
    </div>
  )
}

function ExperienceSkeleton() {
  return (
    <>
      <div className="stats">
        {[1, 2, 3].map((item) => (
          <div key={item} className="glass-card stat">
            <Shape width="110px" /><Shape width="54px" className="skeleton-subheading" />
          </div>
        ))}
      </div>
      <div className="section">
        <div className="section-heading"><Shape className="skeleton-eyebrow" /><Shape width="220px" className="skeleton-subheading" /></div>
        <div className="timeline">
          <span className="timeline-track" />
          <div className="timeline-item"><div className="glass-card timeline-card skeleton-card-body">
            <Shape width="28%" /><Shape width="50%" className="skeleton-subheading" /><Lines widths={['100%', '94%', '80%', '70%']} />
          </div></div>
        </div>
      </div>
    </>
  )
}

function ContactSkeleton() {
  return (
    <div className="contact-grid">
      <div className="glass-card contact-card contact-email-card skeleton-card-body">
        <Shape width="145px" /><Shape width="90%" className="skeleton-field" />
      </div>
      <div className="glass-card contact-form-card contact-form-col">
        <div className="contact-form">
          <Shape width="145px" />
          <div className="form-row"><Shape className="skeleton-field" /><Shape className="skeleton-field" /></div>
          <Shape className="skeleton-field" />
          <Shape className="skeleton-message" />
          <Shape className="skeleton-action" />
        </div>
      </div>
      <div className="glass-card contact-card contact-info-col skeleton-card-body">
        <Shape width="94px" /><Shape className="skeleton-field" /><Shape className="skeleton-field" />
      </div>
    </div>
  )
}

function InteriorSkeleton({ kind, children }: { kind: SkeletonKind; children: ReactNode }) {
  return (
    <div className={`page site-width skeleton-interior ${kind === 'project' ? 'case-study' : ''}`}>
      {kind === 'project' && <Shape className="back-link skeleton-back-link" />}
      <Header kind={kind} />
      {children}
    </div>
  )
}

export function RouteSkeleton({ pathname, announcement }: { pathname: string; announcement?: string }) {
  const kind = kindFor(pathname)
  const interiors = {
    work: <WorkSkeleton />,
    project: <ProjectSkeleton pathname={pathname} />,
    about: <AboutSkeleton />,
    experience: <ExperienceSkeleton />,
    contact: <ContactSkeleton />,
    page: null,
  }

  return (
    <div className="route-loading" data-skeleton={kind}>
      {announcement !== undefined && <p className="sr-only" role="status">{announcement}</p>}
      <div aria-busy={announcement !== undefined || undefined} className="skeleton-region">
        <div aria-hidden="true">
          {kind === 'home' ? <HomeSkeleton /> : <InteriorSkeleton kind={kind}>{interiors[kind]}</InteriorSkeleton>}
        </div>
      </div>
    </div>
  )
}

export function StartupSkeleton({ pathname }: { pathname: string }) {
  return (
    <div className="startup-placeholder" aria-hidden="true">
      <div className="startup-header">
        <div className="header-inner site-width">
          <div className="brand"><span className="brand-mark">A</span><span>{home.name}</span></div>
          <div className="startup-nav"><Shape width="300px" className="skeleton-pills" /></div>
          <div className="header-actions">
            <Shape className="skeleton-icon" />
            <Shape className="skeleton-icon menu-toggle" />
          </div>
        </div>
      </div>
      <RouteSkeleton pathname={pathname} />
    </div>
  )
}
