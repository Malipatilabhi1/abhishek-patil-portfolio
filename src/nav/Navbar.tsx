import { useRef, useState } from 'react'
import { LayoutGroup, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { NavLink, useLocation } from 'react-router'
import { queries, useMediaQuery } from '../useMediaQuery'
import { MobileMenu } from './MobileMenu'
import { navigation } from './navigation'
import { ThemeToggle } from './ThemeToggle'

const SCROLLED_AT = 8
const HIDE_AFTER = 140

export function Navbar({ focusMain }: { focusMain: () => void }) {
  const { scrollY } = useScroll()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const reduceMotion = useMediaQuery(queries.reducedMotion)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const focusWithin = useRef(false)
  const desktopNav = useRef<HTMLElement>(null)

  function focusDesktopNavigation() {
    const activeLink = desktopNav.current?.querySelector<HTMLAnchorElement>('a[aria-current="page"]')
    const target = activeLink ?? desktopNav.current?.querySelector('a')
    target?.focus({ preventScroll: true })
  }

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0
    setScrolled(current > SCROLLED_AT)
    // On inner pages, reveal the header on scroll up or when a control has focus.
    if (isHome || focusWithin.current || current < HIDE_AFTER) setHidden(false)
    else if (Math.abs(current - previous) > 4) setHidden(current > previous)
  })

  return (
    <motion.header
      className="site-header"
      data-scrolled={scrolled}
      animate={{ y: !isHome && hidden ? '-110%' : '0%' }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      onFocus={() => {
        focusWithin.current = true
        setHidden(false)
      }}
      onBlur={(event) => {
        focusWithin.current = event.currentTarget.contains(event.relatedTarget)
      }}
    >
      <div className="header-inner site-width">
        <div className="header-controls">
          <LayoutGroup>
            <nav className="desktop-nav" aria-label="Primary" ref={desktopNav}>
              {navigation.map(({ path, title }) => (
                <NavLink key={path} to={path} end={path === '/'}>
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          className="nav-indicator"
                          layoutId="active-navigation"
                          transition={{ duration: reduceMotion ? 0 : 0.21, ease: [0.22, 1, 0.36, 1] }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="nav-label">{title}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </LayoutGroup>
          <ThemeToggle />
          <MobileMenu focusMain={focusMain} focusDesktopNavigation={focusDesktopNavigation} />
        </div>
      </div>
    </motion.header>
  )
}
