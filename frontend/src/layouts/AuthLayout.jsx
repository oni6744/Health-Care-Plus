import { Link, Outlet } from 'react-router'
import ThemeToggle from '@/components/shared/ThemeToggle'
import {
  ArrowLeft,
  CalendarDays,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'

import healthcareTeam from '@/assets/images/healthcare-team.webp'
import healthcareTeam768 from '@/assets/images/healthcare-team-768.webp'

const benefits = [
  {
    id: 1,
    icon: Stethoscope,
    title: 'Find the right doctor',
    description: 'Explore specialists and their profiles.',
  },
  {
    id: 2,
    icon: CalendarDays,
    title: 'Manage appointments',
    description: 'Keep your upcoming visits organized.',
  },
  {
    id: 3,
    icon: HeartPulse,
    title: 'Stay connected to your care',
    description: 'Access your healthcare account in one place.',
  },
]

export default function AuthLayout() {
  return (
    <div
      className="
        min-h-dvh
        bg-background text-foreground
      "
    >

      <div className="grid min-h-dvh lg:grid-cols-2">

        {/* Left branding panel */}

        <aside
          aria-label="About Health Care Plus"
          className="
            relative hidden overflow-hidden
            bg-linear-to-br
            from-teal-50 via-cyan-50 to-blue-100
            dark:from-teal-950
            dark:via-slate-950
            dark:to-blue-950
            lg:flex lg:flex-col
          "
        >

          {/* Decorative background */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -left-32 -top-32
              size-96 rounded-full
              bg-teal-300/25
              blur-3xl
              dark:bg-teal-500/10
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -bottom-32 -right-32
              size-96 rounded-full
              bg-blue-300/30
              blur-3xl
              dark:bg-blue-500/10
            "
          />

          <div
            className="
              relative z-10 mx-auto
              flex w-full max-w-2xl
              flex-1 flex-col justify-between
              gap-10 p-10
              xl:px-16 xl:py-12
            "
          >

            {/* Desktop logo */}

            <Link
              to="/"
              aria-label="Health Care Plus homepage"
              className="
                inline-flex w-fit items-center gap-3
                rounded-xl
              "
            >

              <img
                src="/healthcare-logo.svg"
                alt=""
                width={48}
                height={48}
                className="size-12"
              />

              <span
                className="
                  text-2xl font-extrabold
                  tracking-tight
                "
              >
                Health Care
                <span className="text-primary">
                  {' '}Plus
                </span>
              </span>

            </Link>

            {/* Branding content */}

            <div>

              <div
                className="
                  inline-flex items-center gap-2
                  rounded-full border
                  border-teal-200
                  bg-white/70
                  px-4 py-2
                  text-xs font-semibold
                  text-teal-800
                  dark:border-teal-800
                  dark:bg-teal-950/60
                  dark:text-teal-300
                "
              >

                <HeartPulse
                  size={16}
                  aria-hidden="true"
                />

                Healthcare at your fingertips

              </div>

              <h2
                className="
                  mt-6 text-4xl font-extrabold
                  leading-[1.15] tracking-tight
                  xl:text-5xl
                "
              >
                Your health.
                <br />

                <span className="text-primary">
                  Your care.
                </span>

                <br />
                One place.
              </h2>

              <p
                className="
                  mt-5 max-w-md
                  text-base leading-7
                  text-muted-foreground
                  xl:text-lg
                "
              >
                Find doctors, manage appointments and
                stay connected to your healthcare journey.
              </p>

              {/* Healthcare team image */}

              <div
                className="
                  relative mt-8
                  overflow-hidden rounded-3xl
                  border border-white/60
                  bg-card shadow-card
                  dark:border-white/10
                "
              >

                <picture>

                  <source
                    media="(min-width: 1024px)"
                    srcSet={`
                      ${healthcareTeam768} 768w,
                      ${healthcareTeam} 1100w
                    `}
                    sizes="(min-width: 1280px) 544px, 44vw"
                  />

                 <img
  src={healthcareTeam768}
  alt="Healthcare professionals working together"
  width={768}
  height={768}
  loading="lazy"
  decoding="async"
  className="
    block h-56 w-full
    object-cover
    object-[center_15%]
    xl:h-64
  "
/>

                </picture>

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    inset-0 bg-linear-to-t
                    from-slate-950/15
                    via-transparent to-transparent
                  "
                />

              </div>

              {/* Benefits */}

              <div className="mt-8 space-y-5">

                {benefits.map((benefit) => {
                  const Icon = benefit.icon

                  return (
                    <div
                      key={benefit.id}
                      className="flex items-center gap-4"
                    >

                      <div
                        className="
                          flex size-11 shrink-0
                          items-center justify-center
                          rounded-2xl
                          bg-white/90
                          text-teal-700
                          shadow-soft
                          dark:bg-teal-950
                          dark:text-teal-300
                        "
                      >

                        <Icon
                          size={21}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />

                      </div>

                      <div>

                        <h3 className="text-sm font-bold">
                          {benefit.title}
                        </h3>

                        <p
                          className="
                            mt-1 text-sm
                            text-muted-foreground
                          "
                        >
                          {benefit.description}
                        </p>

                      </div>

                    </div>
                  )
                })}

              </div>

            </div>

            {/* Branding footer */}

            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Health Care Plus.
              All rights reserved.
            </p>

          </div>

        </aside>

        {/* Right authentication panel */}

        <div
          className="
            flex min-h-dvh min-w-0
            flex-col bg-background
            px-5 py-6
            sm:px-10 sm:py-8
            lg:px-12
            xl:px-20
          "
        >

          {/* Top navigation */}

          <header className="flex items-center justify-between">

            <Link
              to="/"
              className="
                inline-flex min-h-11
                items-center gap-2
                rounded-lg
                text-sm font-semibold
                text-muted-foreground
                hover:text-primary
              "
            >

              <ArrowLeft
                size={18}
                aria-hidden="true"
              />

              Back to home

            </Link>

            <ThemeToggle />

          </header>

          {/* Authentication content */}

          <main
            className="
              mx-auto flex w-full max-w-md
              flex-1 flex-col justify-center
              py-10 sm:py-14
            "
          >

            {/* Mobile branding */}

            <Link
              to="/"
              aria-label="Health Care Plus homepage"
              className="
                mb-9 inline-flex w-fit
                items-center gap-3
                rounded-xl lg:hidden
              "
            >

              <img
                src="/healthcare-logo.svg"
                alt=""
                width={44}
                height={44}
                className="size-11"
              />

              <span
                className="
                  text-xl font-extrabold
                  tracking-tight
                "
              >
                Health Care
                <span className="text-primary">
                  {' '}Plus
                </span>
              </span>

            </Link>

            {/* Login, registration and verification pages */}

            <Outlet />

          </main>

          {/* Authentication footer */}

          <footer
            className="
              flex items-center justify-center
              gap-2 text-center
              text-xs leading-5
              text-muted-foreground
            "
          >

            <ShieldCheck
              size={16}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />

            <span>
              Never share your password or verification code.
            </span>

          </footer>

        </div>

      </div>

    </div>
  )
}