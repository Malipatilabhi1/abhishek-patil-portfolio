import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { useInView } from 'motion/react'
import { Link } from 'react-router'
import {
  about, education, experience, experienceLabel, formatPeriod, getLink, getSocialLinks, homeSections,
  profile, projects, skills, spokenLanguages, yearsOfExperience,
} from '../content'
import { serviceIcons } from '../about/serviceIcons'
import { Reveal } from '../components/Reveal'
import { CountUp } from '../experience/CountUp'
import { ArrowIcon, BriefcaseIcon, CalendarIcon, DownloadIcon, FrontendIcon, LayersIcon, PinIcon } from '../icons'
import { socialIcons } from '../socialIcons'
import { queries, useMediaQuery } from '../useMediaQuery'
import { ProjectCard } from '../work/ProjectCard'
import { clientProjectCount, orderProjects } from '../work/workModel'

type HeadingProps = {
  id: string
  eyebrow: string
  title: string
  /** Rendered after the title in the accent gradient. */
  highlight: string
}

function SectionHeading({ id, eyebrow, title, highlight }: HeadingProps) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title" id={id}>
        {title} <span className="highlight">{highlight}</span>
      </h2>
    </div>
  )
}

type HomeSectionProps = HeadingProps & {
  className?: string
  /** Link shown beside the heading on wide screens (e.g. "View all work"). */
  action?: ReactNode
  children: ReactNode
}

function HomeSection({ className, action, children, ...heading }: HomeSectionProps) {
  return (
    <section className={['home-section site-width', className].filter(Boolean).join(' ')} aria-labelledby={heading.id}>
      <div className="home-section-head">
        <SectionHeading {...heading} />
        {action}
      </div>
      {children}
    </section>
  )
}

function SectionLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="section-link" to={to}>
      {children}
      <ArrowIcon className="button-icon" />
    </Link>
  )
}

/** Moves the card's glow to the pointer (CSS reads --mx / --my). */
function spotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return
  const card = event.currentTarget
  const bounds = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${event.clientX - bounds.left}px`)
  card.style.setProperty('--my', `${event.clientY - bounds.top}px`)
}

function Stats() {
  const reduceMotion = useMediaQuery(queries.reducedMotion)
  const technologies = new Set(skills.flatMap((group) => group.items)).size
  const items = [
    { icon: CalendarIcon, value: yearsOfExperience(), suffix: '+', label: 'Years of experience' },
    { icon: BriefcaseIcon, value: experience.length, suffix: '', label: 'Companies' },
    { icon: LayersIcon, value: clientProjectCount(), suffix: '', label: 'Client projects' },
    // Rounded down to a multiple of five, so "25+" stays true as the list changes.
    { icon: FrontendIcon, value: Math.floor(technologies / 5) * 5, suffix: '+', label: homeSections.stats.technologies },
  ]

  return (
    <section className="home-stats site-width" aria-label={homeSections.stats.label}>
      <Reveal>
        <dl className="stats-strip">
          {items.map(({ icon: Icon, value, suffix, label }) => (
            <div key={label} className="stats-strip-item">
              <span className="stats-strip-icon" aria-hidden="true"><Icon /></span>
              <dt>{label}</dt>
              <dd><CountUp value={value} suffix={suffix} reduceMotion={reduceMotion} /></dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}

function AboutIntro() {
  const copy = homeSections.about
  const photo = about.photo
  const resume = getLink('resume')
  const current = experience.find((role) => role.end === null)
  const facts = [
    { term: copy.facts.location, detail: profile.location },
    { term: copy.facts.experience, detail: experienceLabel() },
    ...(current ? [{ term: copy.facts.current, detail: current.company.replace(/ Software Solutions$/, '') }] : []),
    { term: copy.facts.languages, detail: spokenLanguages.join(', ') },
  ]

  return (
    <section className="home-section site-width" aria-labelledby="home-about-heading">
      <div className="home-about">
        <Reveal className="home-about-media">
          <div className="photo-frame">
            <span className="photo-ring" aria-hidden="true" />
            <span className="photo-dots" aria-hidden="true" />
            <div className="photo-shape">
              {photo
                ? <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" decoding="async" />
                : <span className="photo-fallback" aria-hidden="true">A</span>}
            </div>
            {profile.available && (
              <span className="photo-badge photo-badge-top" aria-hidden="true">
                <span className="status-dot" />Available for work
              </span>
            )}
            <span className="photo-badge photo-badge-bottom" aria-hidden="true">
              <PinIcon />{profile.location}
            </span>
          </div>
        </Reveal>

        <Reveal className="home-about-copy" delay={0.1}>
          <SectionHeading id="home-about-heading" eyebrow={copy.eyebrow} title={copy.title} highlight={copy.highlight} />
          {copy.text.map((paragraph) => <p key={paragraph} className="home-about-text">{paragraph}</p>)}
          <dl className="fact-grid">
            {facts.map(({ term, detail }) => (
              <div key={term} className="fact">
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="page-actions">
            <Link className="button button-primary button-glow" to="/about">
              {copy.more}
              <ArrowIcon className="button-icon" />
            </Link>
            {resume && (
              <a className="button button-secondary" href={resume} download>
                <DownloadIcon className="button-icon" />
                {homeSections.resume}
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Services() {
  const copy = homeSections.services

  return (
    <HomeSection id="home-services-heading" eyebrow={copy.eyebrow} title={copy.title} highlight={copy.highlight}>
      <ul className="service-grid">
        {about.services.map(({ icon, title, text }, index) => {
          const Icon = serviceIcons[icon]
          return (
            <li key={title}>
              <Reveal className="reveal-fill" delay={index * 0.08}>
                <article className="glass-card service-card spotlight-card" onPointerMove={spotlight}>
                  <span className="service-number" aria-hidden="true">0{index + 1}</span>
                  <span className="service-icon" aria-hidden="true"><Icon /></span>
                  <h3 className="service-title">{title}</h3>
                  <p className="service-text">{text}</p>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </HomeSection>
  )
}

function FeaturedWork() {
  const copy = homeSections.work
  const featured = orderProjects(projects).filter((project) => project.featured).slice(0, 4)

  return (
    <HomeSection
      id="home-work-heading" eyebrow={copy.eyebrow} title={copy.title} highlight={copy.highlight}
      action={<SectionLink to="/work">{copy.all}</SectionLink>}
    >
      <ul className="home-work-grid">
        {featured.map((project, index) => (
          <li key={project.slug}>
            <Reveal className="reveal-fill" delay={(index % 2) * 0.08}>
              <ProjectCard project={project} index={index} total={featured.length} from="" compact />
            </Reveal>
          </li>
        ))}
      </ul>
    </HomeSection>
  )
}

function Journey() {
  const copy = homeSections.journey
  const list = useRef<HTMLOListElement>(null)
  const inView = useInView(list, { once: true, margin: '0px 0px -15% 0px' })
  // Oldest first, so the line reads left to right (top to bottom on phones).
  const steps = [
    { key: 'education', period: `${education.start} – ${education.end}`, title: education.degree, place: education.school, tag: copy.education, current: false },
    ...[...experience].reverse().map((role) => ({
      key: `${role.company}-${role.start}`,
      period: formatPeriod(role.start, role.end),
      title: role.role,
      place: role.company,
      tag: role.focus,
      current: role.end === null,
    })),
  ]

  return (
    <HomeSection
      id="home-journey-heading" eyebrow={copy.eyebrow} title={copy.title} highlight={copy.highlight}
      action={<SectionLink to="/experience">{copy.all}</SectionLink>}
    >
      <ol className="journey" ref={list} data-inview={inView}>
        <span className="journey-line" aria-hidden="true" />
        {steps.map(({ key, period, title, place, tag, current }, index) => (
          <li key={key} className="journey-step" data-current={current} style={{ '--step': index } as CSSProperties}>
            <span className="journey-node" aria-hidden="true" />
            <p className="journey-period">{period}</p>
            <h3 className="journey-title">{title}</h3>
            <p className="journey-place">{place}</p>
            <p className="journey-tag">{current ? 'Current · ' : ''}{tag}</p>
          </li>
        ))}
      </ol>
    </HomeSection>
  )
}

function ContactCta() {
  const copy = homeSections.contact
  const socials = getSocialLinks()

  return (
    <section className="home-section site-width" aria-labelledby="home-contact-heading">
      <Reveal>
        <div className="home-cta">
          <div className="home-cta-glow" aria-hidden="true"><span /><span /><span /></div>
          <SectionHeading id="home-contact-heading" eyebrow={copy.eyebrow} title={copy.title} highlight={copy.highlight} />
          <p className="home-cta-text">{copy.text}</p>
          <div className="home-cta-actions">
            <Link className="button button-primary button-glow" to="/contact">
              {copy.primary}
              <ArrowIcon className="button-icon" />
            </Link>
            <ul className="social-icons" aria-label="Social links">
              {socials.map(({ key, label, href, external }) => {
                const Icon = socialIcons[key]
                return (
                  <li key={key}>
                    <a className="icon-button" href={href} title={label}
                      aria-label={external ? `${label} (opens in a new tab)` : label}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      <Icon />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

/** Everything below the hero on Home: a short tour that links to each full page. */
export function HomeSections() {
  return (
    <div className="home-sections">
      <Stats />
      <AboutIntro />
      <Services />
      <FeaturedWork />
      <Journey />
      <ContactCta />
    </div>
  )
}
