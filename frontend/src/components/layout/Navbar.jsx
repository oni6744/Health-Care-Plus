import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'

import {
  Menu,
  X,
  Sun,
  Moon,
  HeartPulse,
  ArrowUpRight,
  LogIn,
  Sparkles,
} from 'lucide-react'

import { useTheme } from '@/hooks/useTheme'
import { Button } from '@/components/ui/button'

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Doctors', path: '/doctors' },
  { name: 'AI Assistant', isAI: true },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar({ onOpenChat }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { darkMode, toggleTheme } = useTheme()

  const menuButtonRef = useRef(null)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20)
    }

    function handleResize() {
      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    window.addEventListener('resize', handleResize)
    document.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [mobileMenuOpen])

  function closeMenu() {
    setMobileMenuOpen(false)
  }

  function handleAIChat() {
    closeMenu()
    onOpenChat()
  }

  return (
    <header
      className={`
        sticky top-0 z-50 w-full
        border-b transition-all duration-300
        ${
          scrolled
            ? 'border-border bg-card/90 shadow-soft backdrop-blur-xl'
            : 'border-border/70 bg-card'
        }
      `}
    >
      <nav
        aria-label="Main navigation"
        className="page-container"
      >
        <div className="flex h-20 items-center justify-between gap-3">

          {/* Logo */}

          <Link
            to="/"
            onClick={closeMenu}
            aria-label="Health Care Plus homepage"
            className="group flex shrink-0 items-center gap-2.5"
          >

            <div className="flex size-11 items-center justify-center rounded-2xl bg-linear-to-br from-teal-500 to-teal-700 shadow-lg shadow-teal-600/20 transition-transform duration-300 motion-safe:group-hover:scale-105">

              <HeartPulse
                size={26}
                strokeWidth={2}
                className="text-white"
                aria-hidden="true"
              />

            </div>

            <div className="flex flex-col">

              <span className="text-base font-extrabold tracking-tight text-foreground sm:text-xl">
                Health Care
                <span className="text-primary"> Plus</span>
              </span>

              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:block">
                Care beyond boundaries
              </span>

            </div>

          </Link>

          {/* Desktop Navigation */}

          <div className="hidden items-center gap-6 xl:flex">

            {navigation.map((item) =>
              item.isAI ? (

                <button
                  key={item.name}
                  type="button"
                  onClick={handleAIChat}
                  aria-haspopup="dialog"
                  className="
                    group relative inline-flex
                    items-center gap-2
                    whitespace-nowrap rounded-full
                    border border-teal-200
                    bg-linear-to-r
                    from-teal-50 to-cyan-50
                    px-4 py-2.5
                    text-sm font-bold
                    text-teal-800
                    transition-all duration-300
                    hover:border-teal-400
                    hover:shadow-md
                    hover:shadow-teal-500/15
                    dark:border-teal-800
                    dark:from-teal-950
                    dark:to-cyan-950
                    dark:text-teal-300
                    dark:hover:border-teal-500
                    motion-safe:hover:-translate-y-0.5
                  "
                >

                  <Sparkles
                    size={17}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="
                      transition-transform duration-300
                      motion-safe:group-hover:rotate-12
                      motion-safe:group-hover:scale-110
                    "
                  />

                  AI Assistant

                </button>

              ) : (

                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `group relative whitespace-nowrap
                     py-2 text-sm font-semibold
                     transition-colors duration-200
                     ${
                       isActive
                         ? 'text-primary'
                         : 'text-muted-foreground hover:text-primary'
                     }`
                  }
                >

                  {({ isActive }) => (
                    <>
                      {item.name}

                      <span
                        aria-hidden="true"
                        className={`
                          absolute bottom-0 left-0
                          h-0.5 rounded-full
                          bg-primary transition-all
                          duration-300
                          ${
                            isActive
                              ? 'w-full'
                              : 'w-0 group-hover:w-full'
                          }
                        `}
                      />
                    </>
                  )}

                </NavLink>

              )
            )}

          </div>

          {/* Right Side Actions */}

          <div className="flex items-center gap-2 sm:gap-3">

            {/* Theme Toggle */}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                darkMode
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              className="
                flex size-10 shrink-0
                items-center justify-center
                rounded-xl border border-border
                bg-background text-foreground
                transition-all duration-300
                hover:border-primary/40
                hover:bg-accent
              "
            >

              {darkMode ? (
                <Sun
                  size={19}
                  className="text-amber-400"
                  aria-hidden="true"
                />
              ) : (
                <Moon
                  size={19}
                  aria-hidden="true"
                />
              )}

            </button>

            {/* Desktop Authentication */}

            <div className="hidden items-center gap-2 xl:flex">

              <Button
                asChild
                variant="ghost"
                className="px-3"
              >
                <Link to="/login">
                  Login
                </Link>
              </Button>

              <Button
                asChild
                className="group px-4 shadow-md shadow-teal-700/15"
              >
                <Link to="/register">

                  Get Started

                  <ArrowUpRight
                    aria-hidden="true"
                    className="
                      transition-transform duration-300
                      motion-safe:group-hover:translate-x-0.5
                      motion-safe:group-hover:-translate-y-0.5
                    "
                  />

                </Link>
              </Button>

            </div>

            {/* Mobile Menu Button */}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={
                mobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="
                flex size-10 shrink-0
                items-center justify-center
                rounded-xl border border-border
                transition-colors hover:bg-accent
                xl:hidden
              "
            >
              {mobileMenuOpen ? (
                <X size={23} aria-hidden="true" />
              ) : (
                <Menu size={23} aria-hidden="true" />
              )}
            </button>

          </div>
        </div>

        {/* Mobile Navigation */}

        <div
          id="mobile-navigation"
          hidden={!mobileMenuOpen}
          className="max-h-[75dvh] overflow-y-auto xl:hidden"
        >

          <div className="animate-fade-in border-t border-border py-5">

            <div className="flex flex-col gap-2">

              {navigation.map((item) =>
                item.isAI ? (

                  <button
                    key={item.name}
                    type="button"
                    onClick={handleAIChat}
                    aria-haspopup="dialog"
                    className="
                      flex w-full items-center gap-3
                      rounded-xl border border-teal-200
                      bg-linear-to-r
                      from-teal-50 to-cyan-50
                      px-4 py-3.5
                      text-sm font-bold text-teal-800
                      transition-colors
                      dark:border-teal-800
                      dark:from-teal-950
                      dark:to-cyan-950
                      dark:text-teal-300
                    "
                  >

                    <Sparkles
                      size={19}
                      aria-hidden="true"
                    />

                    AI Assistant

                    <ArrowUpRight
                      size={17}
                      className="ml-auto"
                      aria-hidden="true"
                    />

                  </button>

                ) : (

                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `flex items-center justify-between
                       rounded-xl px-4 py-3.5
                       text-sm font-semibold
                       transition-colors duration-200
                       ${
                         isActive
                           ? 'bg-accent text-accent-foreground'
                           : 'text-muted-foreground hover:bg-muted hover:text-primary'
                       }`
                    }
                  >
                    {item.name}
                  </NavLink>

                )
              )}

            </div>

            {/* Mobile Authentication */}

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-5">

              <Button
                asChild
                variant="outline"
                className="w-full"
              >
                <Link
                  to="/login"
                  onClick={closeMenu}
                >
                  <LogIn aria-hidden="true" />
                  Login
                </Link>
              </Button>

              <Button
                asChild
                className="w-full px-3"
              >
                <Link
                  to="/register"
                  onClick={closeMenu}
                >
                  Get Started
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>

            </div>

          </div>
        </div>

      </nav>
    </header>
  )
}