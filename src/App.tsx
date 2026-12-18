import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useParams } from 'react-router'
import { MotionConfig, motion } from 'motion/react'
import { chapters, projects } from './content'
import { PortfolioChat } from './chat/PortfolioChat'
import { ChapterPlaceholder } from './ChapterPlaceholder'
import { Footer } from './components/Footer'
import { RouteSkeleton } from './components/RouteSkeleton'
import { Navbar } from './nav/Navbar'
import { NotFound } from './NotFound'
import { getPageMetadata } from './metadata'
import { usePageVisibility } from './usePageVisibility'
import { queries, useMediaQuery } from './useMediaQuery'

const Home = lazy(() => import('./Home').then((module) => ({ default: module.Home })))
const WorkPage = lazy(() => import('./work/WorkPage').then((module) => ({ default: module.WorkPage })))
const CaseStudy = lazy(() => import('./work/CaseStudy').then((module) => ({ default: module.CaseStudy })))
const ExperiencePage = lazy(() => import('./experience/ExperiencePage').then((module) => ({ default: module.ExperiencePage })))
const AboutPage = lazy(() => import('./about/AboutPage').then((module) => ({ default: module.AboutPage })))
const ContactPage = lazy(() => import('./contact/ContactPage').then((module) => ({ default: module.ContactPage })))

function RouteLoading({ pathname }: { pathname: string }) {
  const [announcement, setAnnouncement] = useState('')
  useEffect(() => {
    // Let the live region mount before adding its announcement.
    const frame = requestAnimationFrame(() => setAnnouncement('Loading page…'))
    return () => cancelAnimationFrame(frame)
  }, [])

  return <RouteSkeleton pathname={pathname} announcement={announcement} />
}

function Page({ children }: { children: ReactNode }) {
  const reduceMotion = useMediaQuery(queries.reducedMotion)
  const { pathname } = useLocation()

  return (
    <Suspense fallback={<RouteLoading pathname={pathname} />}>
      <motion.div
        className="route-content"
        initial={reduceMotion ? false : { opacity: 0.88, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.21, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </Suspense>
  )
}

function CaseStudyRoute() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug?.toLowerCase())
  if (!project) return <Page><NotFound /></Page>
  return <Page><CaseStudy project={project} /></Page>
}

function Portfolio() {
  const location = useLocation()
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(location.pathname)
  const pageVisible = usePageVisibility()
  const focusMain = useCallback(() => {
    main.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const { title, canonical, names, properties } = getPageMetadata(location.pathname)
    document.title = title
    for (const [key, values] of [['name', names], ['property', properties]] as const) {
      for (const [attribute, content] of Object.entries(values)) {
        let tag = document.head.querySelector<HTMLMetaElement>(`meta[${key}="${attribute}"]`)
        if (content === null) {
          tag?.remove()
          continue
        }
        if (!tag) {
          tag = document.createElement('meta')
          tag.setAttribute(key, attribute)
          document.head.append(tag)
        }
        tag.content = content
      }
    }
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) {
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.append(link)
      }
      link.href = canonical
    } else {
      link?.remove()
    }
  }, [location.pathname])

  useLayoutEffect(() => {
    const root = document.documentElement
    root.toggleAttribute('data-page-hidden', !pageVisible)
    return () => root.removeAttribute('data-page-hidden')
  }, [pageVisible])

  useEffect(() => {
    if (previousPath.current === location.pathname) return
    previousPath.current = location.pathname
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (!main.current?.closest('[inert]')) focusMain()
  }, [focusMain, location.pathname])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar focusMain={focusMain} />
      <main id="main-content" ref={main} tabIndex={-1}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/work" element={<Page><WorkPage /></Page>} />
          <Route path="/work/:slug" element={<CaseStudyRoute />} />
          <Route path="/experience" element={<Page><ExperiencePage /></Page>} />
          <Route path="/about" element={<Page><AboutPage /></Page>} />
          <Route path="/contact" element={<Page><ContactPage /></Page>} />
          {/* Fallback for any future chapter that doesn't have its own page yet. */}
          {chapters.filter(({ path }) => !['/work', '/experience', '/about', '/contact'].includes(path)).map(({ path, title, eyebrow, intro }) => (
            <Route key={path} path={path} element={
              <Page><ChapterPlaceholder title={title} eyebrow={eyebrow} intro={intro} /></Page>
            } />
          ))}
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </main>
      <Footer />
      <PortfolioChat />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Portfolio />
      </BrowserRouter>
    </MotionConfig>
  )
}
