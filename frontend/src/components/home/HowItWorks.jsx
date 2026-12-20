import {
  Search,
  CalendarDays,
  ClipboardCheck,
  HeartPulse,
  ArrowRight,
  Route,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

const steps = [
  {
    id: 1,
    number: '01',
    title: 'Find a Doctor',
    description:
      'Search by specialty, location or doctor name to find the right healthcare professional.',
    icon: Search,
    iconColor:
      'bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400',
    badgeColor:
      'bg-teal-700 text-white dark:bg-teal-400 dark:text-teal-950',
  },
  {
    id: 2,
    number: '02',
    title: 'Choose a Time',
    description:
      'Check the doctor’s availability and select a convenient appointment date and time.',
    icon: CalendarDays,
    iconColor:
      'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
    badgeColor:
      'bg-blue-700 text-white dark:bg-blue-400 dark:text-blue-950',
  },
  {
    id: 3,
    number: '03',
    title: 'Confirm Appointment',
    description:
      'Sign in to your patient account, review your appointment details and confirm your booking.',
    icon: ClipboardCheck,
    iconColor:
      'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-400',
    badgeColor:
      'bg-violet-700 text-white dark:bg-violet-400 dark:text-violet-950',
  },
  {
    id: 4,
    number: '04',
    title: 'Receive Care',
    description:
      'Attend your consultation and access your available prescriptions and medical records.',
    icon: HeartPulse,
    iconColor:
      'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400',
    badgeColor:
      'bg-rose-700 text-white dark:bg-rose-400 dark:text-rose-950',
  },
]

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="
        relative overflow-hidden
        border-y border-border
        bg-linear-to-br
        from-teal-50/70 via-white to-blue-50/60
        dark:from-teal-950/30
        dark:via-slate-950
        dark:to-blue-950/30
      "
    >

      {/* Background Decorations */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-32 top-0 size-96
          rounded-full bg-teal-400/10
          blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-32 -right-32 size-96
          rounded-full bg-blue-400/10
          blur-3xl
        "
      />

      <div className="page-container section-spacing relative">

        {/* Section Header */}

        <div className="mx-auto max-w-2xl text-center">

          <div
            className="
              inline-flex items-center gap-2
              rounded-full border border-teal-200
              bg-teal-50 px-4 py-2
              dark:border-teal-800
              dark:bg-teal-950/60
            "
          >
            <Route
              size={16}
              className="text-primary"
              aria-hidden="true"
            />

            <span
              className="
                text-xs font-bold uppercase
                tracking-[0.15em]
                text-teal-800 dark:text-teal-300
              "
            >
              How It Works
            </span>
          </div>

          <h2
            id="how-it-works-title"
            className="section-title mt-5"
          >
            Your healthcare journey,
            <br />

            <span className="text-primary">
              simplified.
            </span>
          </h2>

          <p className="section-description mt-5">
            From finding a doctor to attending your consultation,
            explore the four steps of your healthcare journey.
          </p>

        </div>

        {/* Appointment Journey */}

        <ol
          className="
            relative mt-16 grid
            grid-cols-1 gap-12
            sm:grid-cols-2
            lg:grid-cols-4 lg:gap-6
          "
        >

          {/* Desktop Connecting Line */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              left-[12.5%] right-[12.5%]
              top-12 hidden
              border-t-2 border-dashed
              border-teal-300
              dark:border-teal-800
              lg:block
            "
          />

          {steps.map((step) => {
            const Icon = step.icon

            return (
              <li
                key={step.id}
                className="
                  group relative flex
                  flex-col items-center
                  px-3 text-center
                "
              >

                {/* Icon Container */}

                <div className="relative">

                  <div
                    className={`
                      relative z-10
                      flex size-24
                      items-center justify-center
                      rounded-3xl
                      border-4 border-white
                      shadow-card
                      transition-all duration-300
                      dark:border-slate-900
                      motion-safe:group-hover:-translate-y-2
                      group-hover:shadow-floating
                      ${step.iconColor}
                    `}
                  >
                    <Icon
                      size={38}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="
                        transition-transform duration-300
                        motion-safe:group-hover:scale-110
                      "
                    />
                  </div>

                  {/* Step Number */}

                  <span
                    aria-hidden="true"
                    className={`
                      absolute -right-3 -top-3
                      z-20 flex size-9
                      items-center justify-center
                      rounded-xl
                      border-2 border-white
                      text-xs font-extrabold
                      shadow-md
                      dark:border-slate-900
                      ${step.badgeColor}
                    `}
                  >
                    {step.number}
                  </span>

                </div>

                {/* Step Content */}

                <h3
                  className="
                    mt-7 text-xl font-bold
                    tracking-tight text-foreground
                    transition-colors duration-300
                    group-hover:text-primary
                  "
                >
                  {step.title}
                </h3>

                <p
                  className="
                    mt-3 max-w-65
                    text-sm leading-7
                    text-muted-foreground
                  "
                >
                  {step.description}
                </p>

              </li>
            )
          })}

        </ol>

        {/* Call to Action */}

        <div className="mt-14 text-center">

          <Button
            asChild
            size="lg"
            className="
              group gap-3
              shadow-lg shadow-teal-700/15
            "
          >
            <a href="#doctor-search">

              Find a Doctor

              <ArrowRight
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-1
                "
              />

            </a>
          </Button>

          <p className="mt-4 text-sm text-muted-foreground">
            Explore doctors without creating an account.
          </p>

          <p className="mt-2 text-xs text-muted-foreground">
            Appointment booking is currently under development.
          </p>

        </div>
      </div>
    </section>
  )
}