import {
  ArrowRight,
  Stethoscope,
  MessageCircle,
  HeartPulse,
  CalendarDays,
  Sparkles,
  Search,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

const highlights = [
  {
    id: 1,
    icon: Search,
    text: 'Easy doctor search',
  },
  {
    id: 2,
    icon: CalendarDays,
    text: 'Explore schedules',
  },
  {
    id: 3,
    icon: Stethoscope,
    text: 'Multiple specialties',
  },
]

export default function AppointmentCTA({ onOpenChat }) {
  return (
    <section
      id="appointment-cta"
      aria-labelledby="appointment-cta-title"
      className="page-container pb-16 md:pb-24"
    >

      <div
        className="
          relative isolate overflow-hidden
          rounded-[2rem]
          bg-linear-to-br
          from-teal-800 via-teal-700 to-blue-800
          px-6 py-14 text-white
          shadow-floating
          dark:from-teal-950
          dark:via-teal-900
          dark:to-blue-950
          dark:ring-1 dark:ring-teal-800
          sm:px-10 sm:py-16
          lg:px-16 lg:py-20
        "
      >

        {/* Decorative Background Circles */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-32 -top-40
            size-125 rounded-full
            border border-white/10
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-20 -top-28
            size-100 rounded-full
            border border-white/10
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-48 -left-32
            size-125 rounded-full
            bg-cyan-400/10
            blur-3xl
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-20 bottom-0
            size-80 rounded-full
            bg-blue-400/15
            blur-3xl
          "
        />

        {/* Decorative Healthcare Icons */}

        <HeartPulse
          size={230}
          strokeWidth={0.7}
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-8 bottom-0
            hidden -rotate-12
            text-white/10 lg:block
          "
        />

        <Stethoscope
          size={160}
          strokeWidth={0.8}
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -left-8 top-6
            hidden rotate-12
            text-white/10 lg:block
          "
        />

        {/* Main Content */}

        <div className="relative mx-auto max-w-3xl text-center">

          {/* Section Badge */}

          <div
            className="
              inline-flex items-center gap-2
              rounded-full
              border border-white/25
              bg-white/10 px-4 py-2
              backdrop-blur-sm
            "
          >

            <Sparkles
              size={16}
              className="text-teal-200"
              aria-hidden="true"
            />

            <span
              className="
                text-xs font-semibold
                uppercase tracking-[0.15em]
                text-white
              "
            >
              Your Health Matters
            </span>

          </div>

          {/* Main Heading */}

          <h2
            id="appointment-cta-title"
            className="
              mt-7 text-3xl font-extrabold
              leading-tight tracking-tight
              text-white
              sm:text-4xl
              lg:text-5xl
              xl:text-6xl
            "
          >
            Ready to take the next step

            <span className="mt-2 block text-teal-200">
              towards better health?
            </span>

          </h2>

          {/* Description */}

          <p
            className="
              mx-auto mt-6 max-w-2xl
              text-base leading-8
              text-teal-50
              sm:text-lg
            "
          >
            Explore healthcare professionals, compare consultation
            information and find a specialist who fits your needs.
          </p>

          {/* Action Buttons */}

          <div
            className="
              mt-9 flex flex-col
              items-stretch justify-center gap-4
              sm:flex-row sm:items-center
            "
          >

            {/* Find Doctor Button */}

            <Button
              asChild
              size="lg"
              className="
                group gap-3
                bg-white px-8
                font-bold text-teal-800
                shadow-lg
                transition-all duration-300
                hover:bg-teal-50
                hover:shadow-xl
                dark:bg-white
                dark:text-teal-900
                dark:hover:bg-teal-100
                motion-safe:hover:-translate-y-1
              "
            >
              <a href="#doctor-search">

                <Stethoscope aria-hidden="true" />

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

            {/* AI Assistant Button */}

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={onOpenChat}
              aria-haspopup="dialog"
              className="
                group gap-3
                border-white/50
                bg-white/10 px-8
                font-bold text-white
                backdrop-blur-sm
                transition-all duration-300
                hover:border-white
                hover:bg-white/20
                hover:text-white
                dark:border-white/40
                dark:bg-white/10
                dark:text-white
                dark:hover:bg-white/20
                motion-safe:hover:-translate-y-1
              "
            >

              <MessageCircle
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:scale-110
                "
              />

              Ask CareBot

            </Button>

          </div>

          {/* Feature Highlights */}

          <div
            className="
              mt-10 flex flex-wrap
              items-center justify-center
              gap-x-8 gap-y-4
              border-t border-white/20
              pt-7
            "
          >

            {highlights.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.id}
                  className="flex items-center gap-2"
                >

                  <Icon
                    size={18}
                    strokeWidth={2}
                    className="text-teal-200"
                    aria-hidden="true"
                  />

                  <span
                    className="
                      text-sm font-medium
                      text-teal-50
                    "
                  >
                    {item.text}
                  </span>

                </div>
              )
            })}

          </div>

        </div>
      </div>
    </section>
  )
}