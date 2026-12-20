import { Link } from 'react-router'

import {
  HeartPulse,
  ArrowUp,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Search,
  CalendarDays,
  CircleHelp,
  Stethoscope,
  HeartHandshake,
} from 'lucide-react'

const quickLinks = [
  {
    name: 'Home',
    href: '/',
  },
  {
    name: 'Our Services',
    href: '/#services',
  },
  {
    name: 'Featured Doctors',
    href: '/#featured-doctors',
  },
  {
    name: 'How It Works',
    href: '/#how-it-works',
  },
  {
    name: 'Why Choose Us',
    href: '/#why-choose-us',
  },
  {
    name: 'FAQs',
    href: '/#faq',
  },
]

const departments = [
  'Cardiology',
  'Neurology',
  'Dermatology',
  'Orthopedics',
  'Pediatrics',
  'General Medicine',
  'Gynecology',
  'Dentistry',
]

const resources = [
  {
    name: 'Find a Doctor',
    href: '/#doctor-search',
    icon: Search,
  },
  {
    name: 'Appointment Guide',
    href: '/#how-it-works',
    icon: CalendarDays,
  },
  {
    name: 'Medical Departments',
    href: '/#departments',
    icon: Stethoscope,
  },
  {
    name: 'Help and FAQs',
    href: '/#faq',
    icon: CircleHelp,
  },
]

export default function Footer({ onOpenChat }) {
  const currentYear = new Date().getFullYear()

  function scrollToTop() {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <footer
      className="
        relative overflow-hidden
        border-t border-border
        bg-card text-card-foreground
      "
    >

      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-48 -top-48
          size-125 rounded-full
          bg-teal-400/5 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-48 -right-48
          size-125 rounded-full
          bg-blue-400/5 blur-3xl
        "
      />

      <div className="page-container relative">

        {/* Main Footer */}

        <div
          className="
            grid grid-cols-1 gap-12
            py-16 sm:grid-cols-2
            lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]
            lg:gap-10 lg:py-20
          "
        >

          {/* Brand Column */}

          <div>

            <Link
              to="/"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-3"
            >

              <div
                className="
                  flex size-12 items-center
                  justify-center rounded-2xl
                  bg-linear-to-br
                  from-teal-500 to-teal-700
                  text-white shadow-lg
                  shadow-teal-600/20
                  transition-transform duration-300
                  motion-safe:group-hover:scale-105
                "
              >
                <HeartPulse
                  size={28}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-col">

                <span className="text-xl font-extrabold tracking-tight">
                  Health Care{' '}

                  <span className="text-primary">
                    Plus
                  </span>
                </span>

                <span
                  className="
                    mt-1 text-[10px]
                    font-semibold uppercase
                    tracking-[0.15em]
                    text-muted-foreground
                  "
                >
                  Care beyond boundaries
                </span>

              </div>

            </Link>

            <p
              className="
                mt-6 max-w-xs
                text-sm leading-7
                text-muted-foreground
              "
            >
              Making healthcare easier to explore
              through doctor discovery, appointment
              planning and accessible digital services.
            </p>

            {/* Brand Highlights */}

            <div className="mt-6 space-y-4">

              <div className="flex items-center gap-3">

                <div
                  className="
                    flex size-9 shrink-0
                    items-center justify-center
                    rounded-xl bg-accent text-primary
                  "
                >
                  <HeartHandshake
                    size={18}
                    aria-hidden="true"
                  />
                </div>

                <span className="text-sm font-medium">
                  Patient-first approach
                </span>

              </div>

              <div className="flex items-center gap-3">

                <div
                  className="
                    flex size-9 shrink-0
                    items-center justify-center
                    rounded-xl bg-accent text-primary
                  "
                >
                  <ShieldCheck
                    size={18}
                    aria-hidden="true"
                  />
                </div>

                <span className="text-sm font-medium">
                  Privacy-focused design
                </span>

              </div>

            </div>
          </div>

          {/* Quick Links */}

          <nav aria-label="Footer quick links">

            <h2 className="text-base font-bold text-foreground">
              Quick Links
            </h2>

            <div className="mt-3 h-1 w-10 rounded-full bg-primary" />

            <ul className="mt-6 space-y-4">

              {quickLinks.map((link) => (

                <li key={link.name}>

                  <a
                    href={link.href}
                    className="
                      group inline-flex
                      items-center gap-2
                      text-sm text-muted-foreground
                      transition-colors duration-200
                      hover:text-primary
                    "
                  >
                    <span
                      aria-hidden="true"
                      className="
                        size-1.5 rounded-full
                        bg-primary/40
                        transition-colors
                        group-hover:bg-primary
                      "
                    />

                    {link.name}

                  </a>

                </li>

              ))}

            </ul>

          </nav>

          {/* Medical Departments */}

          <div>

            <h2 className="text-base font-bold text-foreground">
              Departments
            </h2>

            <div className="mt-3 h-1 w-10 rounded-full bg-primary" />

            <ul className="mt-6 space-y-4">

              {departments.map((department) => (

                <li
                  key={department}
                  className="text-sm text-muted-foreground"
                >
                  {department}
                </li>

              ))}

            </ul>

            <a
              href="/#departments"
              className="
                group mt-5 inline-flex
                items-center gap-2
                text-sm font-semibold
                text-primary
              "
            >
              Browse departments

              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="
                  transition-transform
                  motion-safe:group-hover:translate-x-0.5
                  motion-safe:group-hover:-translate-y-0.5
                "
              />
            </a>

          </div>

          {/* Patient Resources */}

          <nav aria-label="Patient resources">

            <h2 className="text-base font-bold text-foreground">
              Patient Resources
            </h2>

            <div className="mt-3 h-1 w-10 rounded-full bg-primary" />

            <ul className="mt-6 space-y-5">

              {resources.map((resource) => {
                const Icon = resource.icon

                return (
                  <li key={resource.name}>

                    <a
                      href={resource.href}
                      className="
                        group inline-flex items-center
                        gap-3 text-sm
                        text-muted-foreground
                        transition-colors
                        hover:text-primary
                      "
                    >

                      <Icon
                        size={17}
                        strokeWidth={1.8}
                        className="text-primary"
                        aria-hidden="true"
                      />

                      {resource.name}

                    </a>

                  </li>
                )
              })}

            </ul>

            {/* CareBot Button */}

            <button
              type="button"
              onClick={onOpenChat}
              aria-haspopup="dialog"
              className="
                group mt-7 flex w-full
                items-center justify-between
                gap-3 rounded-2xl
                border border-teal-200
                bg-linear-to-r
                from-teal-50 to-cyan-50
                px-4 py-4
                text-left
                transition-all duration-300
                hover:border-primary
                hover:shadow-soft
                dark:border-teal-800
                dark:from-teal-950
                dark:to-cyan-950
              "
            >

              <span className="flex items-center gap-3">

                <span
                  className="
                    flex size-10 shrink-0
                    items-center justify-center
                    rounded-xl bg-teal-700
                    text-white
                  "
                >
                  <Sparkles
                    size={19}
                    aria-hidden="true"
                  />
                </span>

                <span>

                  <span className="block text-sm font-bold text-foreground">
                    Ask CareBot
                  </span>

                  <span className="mt-1 block text-xs text-muted-foreground">
                    Assistant preview
                  </span>

                </span>

              </span>

              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="
                  shrink-0 text-primary
                  transition-transform
                  motion-safe:group-hover:-translate-y-1
                "
              />

            </button>

          </nav>

        </div>

        {/* Healthcare Disclaimer */}

        <div
          className="
            flex items-start gap-4
            rounded-2xl border border-border
            bg-muted/60 p-5
          "
        >

          <ShieldCheck
            size={22}
            className="mt-0.5 shrink-0 text-primary"
            aria-hidden="true"
          />

          <div>

            <h3 className="text-sm font-bold text-foreground">
              Healthcare Disclaimer
            </h3>

            <p className="mt-2 text-xs leading-6 text-muted-foreground">
              Health Care Plus is currently a demonstration
              platform. Doctor profiles, schedules and reviews
              contain sample information. CareBot does not
              provide medical diagnoses or prescriptions.
              For medical concerns, consult a qualified
              healthcare professional. In an emergency,
              contact local emergency services.
            </p>

          </div>
        </div>

        {/* Bottom Footer */}

        <div
          className="
            mt-10 flex flex-col
            items-center justify-between
            gap-5 border-t border-border
            py-7 pb-24 text-center
            md:flex-row md:pb-7
            md:pr-20 md:text-left
          "
        >

          <p className="text-sm text-muted-foreground">
            © {currentYear}{' '}

            <span className="font-semibold text-foreground">
              Health Care Plus.
            </span>

            {' '}All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="
              group inline-flex
              items-center gap-2
              text-sm font-semibold
              text-primary
            "
          >
            Back to top

            <span
              className="
                flex size-9 items-center
                justify-center rounded-xl
                bg-accent
                transition-all duration-300
                group-hover:bg-primary
                group-hover:text-primary-foreground
                motion-safe:group-hover:-translate-y-1
              "
            >
              <ArrowUp
                size={17}
                aria-hidden="true"
              />
            </span>

          </button>

        </div>
      </div>
    </footer>
  )
}