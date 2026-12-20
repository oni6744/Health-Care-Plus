import {
  HeartHandshake,
  Search,
  CalendarDays,
  Wallet,
  UserRoundCheck,
  ArrowRight,
  HeartPulse,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

import healthcareTeam from '@/assets/images/healthcare-team.webp'
import healthcareTeam480 from '@/assets/images/healthcare-team-480.webp'
import healthcareTeam768 from '@/assets/images/healthcare-team-768.webp'

const benefits = [
  {
    id: 1,
    title: 'Find the Right Specialist',
    description:
      'Explore different medical specialties and discover doctors based on your healthcare needs.',
    icon: Search,
    color:
      'bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-400',
  },
  {
    id: 2,
    title: 'Convenient Scheduling',
    description:
      'Explore weekly consultation schedules and find a day that fits your routine.',
    icon: CalendarDays,
    color:
      'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400',
  },
  {
    id: 3,
    title: 'Transparent Consultation Fees',
    description:
      'Compare displayed consultation fees before choosing a doctor.',
    icon: Wallet,
    color:
      'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-400',
  },
  {
    id: 4,
    title: 'Explore Without Signing Up',
    description:
      'Browse doctor profiles without creating an account or sharing personal medical information.',
    icon: UserRoundCheck,
    color:
      'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400',
  },
]

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-title"
      className="relative overflow-hidden bg-background"
    >

      {/* Background Decoration */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-48 top-1/3
          size-125 rounded-full
          bg-teal-400/5 blur-3xl
        "
      />

      <div className="page-container section-spacing relative">

        <div
          className="
            grid items-center
            gap-14 lg:grid-cols-2
            lg:gap-20
          "
        >

          {/* Left Side - Healthcare Image */}

          <div className="relative mx-auto w-full max-w-xl">

            {/* Decorative Background */}

            <div
              aria-hidden="true"
              className="
                absolute inset-3
                -rotate-3 rounded-[2.5rem]
                bg-linear-to-br
                from-teal-200 to-blue-200
                dark:from-teal-900
                dark:to-blue-950
              "
            />

            {/* Main Image */}

            <div
              className="
                group relative
                overflow-hidden
                rounded-[2rem]
                border-4 border-white
                shadow-floating
                dark:border-slate-800
                sm:rounded-[2.5rem]
              "
            >
              <img
                src={healthcareTeam}
srcSet={`
  ${healthcareTeam480} 480w,
  ${healthcareTeam768} 768w,
  ${healthcareTeam} 1100w
`}
sizes="
  (max-width: 639px) 90vw,
  (max-width: 1023px) 70vw,
  550px
"
alt="Three healthcare professionals discussing information on a tablet"
loading="lazy"
decoding="async"
width={1100}
height={1100}
                className="
                  aspect-square w-full
                  object-cover object-center
                  transition-transform duration-700
                  motion-safe:group-hover:scale-105
                "
              />

              {/* Image Overlay */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-0
                  bg-linear-to-t
                  from-slate-950/25
                  via-transparent
                  to-transparent
                "
              />

            </div>

            {/* Floating Information Card */}

            <div
              className="
                absolute bottom-5 left-4
                flex items-center gap-3
                rounded-2xl
                border border-white/60
                bg-white/95 p-4
                shadow-floating
                backdrop-blur-xl
                sm:bottom-8 sm:left-7
                sm:gap-4 sm:p-5
                dark:border-slate-700
                dark:bg-slate-900/95
              "
            >

              <div
                className="
                  flex size-12 shrink-0
                  items-center justify-center
                  rounded-xl
                  bg-teal-100
                  dark:bg-teal-950
                "
              >
                <HeartHandshake
                  size={26}
                  strokeWidth={1.8}
                  className="text-primary"
                  aria-hidden="true"
                />
              </div>

              <div>

                <p className="text-sm font-bold text-foreground">
                  Patient-first approach
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Your health, our priority
                </p>

              </div>

            </div>

          </div>

          {/* Right Side - Content */}

          <div>

            {/* Section Label */}

            <div
              className="
                inline-flex items-center
                gap-2 rounded-full
                border border-teal-200
                bg-teal-50 px-4 py-2
                dark:border-teal-800
                dark:bg-teal-950/60
              "
            >
              <HeartPulse
                size={17}
                className="text-primary"
                aria-hidden="true"
              />

              <span
                className="
                  text-xs font-bold
                  uppercase tracking-[0.15em]
                  text-teal-800
                  dark:text-teal-300
                "
              >
                Why Choose Us
              </span>

            </div>

            {/* Main Heading */}

            <h2
              id="why-choose-us-title"
              className="section-title mt-6"
            >
              Making healthcare

              <span className="block text-primary">
                easier for everyone.
              </span>

            </h2>

            {/* Description */}

            <p className="section-description mt-5">
              Health Care Plus brings doctor discovery,
              consultation information and appointment
              planning together in one accessible platform.
            </p>

            {/* Benefits */}

            <div className="mt-8 space-y-2">

              {benefits.map((benefit) => {
                const Icon = benefit.icon

                return (
                  <div
                    key={benefit.id}
                    className="
                      group flex items-start gap-4
                      rounded-2xl
                      border border-transparent
                      p-4 transition-all
                      duration-300
                      hover:border-border
                      hover:bg-card
                      hover:shadow-soft
                    "
                  >

                    {/* Benefit Icon */}

                    <div
                      className={`
                        flex size-12 shrink-0
                        items-center justify-center
                        rounded-2xl
                        transition-transform duration-300
                        motion-safe:group-hover:scale-110
                        ${benefit.color}
                      `}
                    >
                      <Icon
                        size={23}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />

                    </div>

                    {/* Benefit Text */}

                    <div>

                      <h3
                        className="
                          text-base font-bold
                          text-foreground
                          transition-colors
                          group-hover:text-primary
                        "
                      >
                        {benefit.title}
                      </h3>

                      <p
                        className="
                          mt-1.5 text-sm
                          leading-6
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

            {/* Action Button */}

            <div className="mt-8">

              <Button
                asChild
                size="lg"
                className="
                  group gap-3
                  shadow-lg shadow-teal-700/15
                "
              >
                <a href="#departments">

                  Explore Departments

                  <ArrowRight
                    aria-hidden="true"
                    className="
                      transition-transform
                      duration-300
                      motion-safe:group-hover:translate-x-1
                    "
                  />

                </a>
              </Button>

            </div>

          </div>
        </div>
      </div>
    </section>
  )
}