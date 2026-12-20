import {
  ArrowRight,
  HeartPulse,
  CalendarDays,
  Stethoscope,
  FileHeart,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import heroDoctor from '@/assets/images/hero-doctor.webp'
import heroDoctor480 from '@/assets/images/hero-doctor-480.webp'
import heroDoctor768 from '@/assets/images/hero-doctor-768.webp'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-teal-50 via-white to-blue-50 dark:from-teal-950/40 dark:via-slate-950 dark:to-blue-950/30">

      {/* Background Decorations */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 -top-48 size-125 rounded-full bg-teal-400/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-48 size-125 rounded-full bg-blue-400/10 blur-3xl"
      />

      <div className="page-container relative">

        <div className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">

          {/* Left Content */}

          <div className="animate-fade-up">

            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-2 dark:border-teal-800 dark:bg-teal-950/60">

              <HeartPulse
                size={17}
                className="text-primary"
                aria-hidden="true"
              />

              <span className="text-xs font-semibold tracking-wide text-teal-800 sm:text-sm dark:text-teal-300">
                Healthcare at your fingertips
              </span>

            </div>

            {/* Main Heading */}

            <h1 className="mt-7 text-[2.65rem] font-extrabold leading-[1.12] tracking-[-0.045em] text-foreground sm:text-6xl lg:text-[3.65rem] xl:text-[4.5rem]">

              Better care
              <br />

              for a{' '}

              <span className="bg-linear-to-r from-teal-700 to-blue-700 bg-clip-text text-transparent dark:from-teal-400 dark:to-blue-400">
                healthier
              </span>

              <br />

              tomorrow.

            </h1>

            {/* Description */}

            <p className="mt-6 max-w-lg text-base leading-8 text-muted-foreground sm:text-lg sm:leading-8">
              Find the right doctor, schedule appointments
              and keep your health records organized.
              Your healthcare journey starts here.
            </p>

            {/* Action Button */}

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">

              <Button
                asChild
                size="lg"
                className="group w-full gap-3 shadow-lg shadow-teal-700/20 sm:w-auto"
              >
                <a href="#services">

                  Explore Services

                  <ArrowRight
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                  />

                </a>
              </Button>

            </div>

            {/* Feature Highlights */}

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-border pt-7">

              <div className="flex items-center gap-2">

                <Stethoscope
                  size={19}
                  className="text-primary"
                  aria-hidden="true"
                />

                <span className="text-sm font-medium text-muted-foreground">
                  Find Doctors
                </span>

              </div>

              <div className="flex items-center gap-2">

                <CalendarDays
                  size={19}
                  className="text-primary"
                  aria-hidden="true"
                />

                <span className="text-sm font-medium text-muted-foreground">
                  Appointments
                </span>

              </div>

              <div className="flex items-center gap-2">

                <FileHeart
                  size={19}
                  className="text-primary"
                  aria-hidden="true"
                />

                <span className="text-sm font-medium text-muted-foreground">
                  Health Records
                </span>

              </div>

            </div>
          </div>

          {/* Right Image Section */}

          <div className="relative mx-auto w-full max-w-lg animate-fade-in lg:max-w-none">

            {/* Decorative Background */}

            <div
              aria-hidden="true"
              className="absolute inset-4 rotate-3 rounded-[2.5rem] bg-linear-to-br from-teal-300/50 to-blue-300/40 dark:from-teal-700/40 dark:to-blue-800/40"
            />

            {/* Doctor Image */}

            <div className="relative overflow-hidden rounded-[2rem] border-4 border-white shadow-floating sm:rounded-[2.5rem] dark:border-slate-800">

              <img
                src={heroDoctor}
srcSet={`
  ${heroDoctor480} 480w,
  ${heroDoctor768} 768w,
  ${heroDoctor} 1100w
`}
sizes="
  (max-width: 555px) 92vw,
  (max-width: 1023px) 512px,
  (max-width: 1279px) 45vw,
  568px
"
width={1100}
height={1375}
                alt="A doctor wearing a stethoscope and holding a tablet"
                fetchPriority="high"
                className="aspect-4/5 w-full object-cover object-center sm:aspect-5/6"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/20 via-transparent to-transparent"
              />

            </div>

            {/* Floating Appointment Card */}

            <div className="absolute bottom-5 left-4 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/95 p-4 shadow-floating backdrop-blur-xl sm:bottom-8 sm:left-6 sm:gap-4 sm:p-5 lg:-left-8 dark:border-slate-700 dark:bg-slate-900/95">

              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 dark:bg-teal-950">

                <CalendarDays
                  size={24}
                  className="text-primary"
                  aria-hidden="true"
                />

              </div>

              <div>

                <p className="text-sm font-bold text-foreground">
                  Appointment Booking
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Plan your next visit
                </p>

              </div>

            </div>

            {/* Floating Heart Icon */}

            <div
              aria-hidden="true"
              className="absolute right-4 top-5 flex size-14 items-center justify-center rounded-2xl border border-white/60 bg-white/90 shadow-card backdrop-blur-lg sm:right-6 sm:top-8 sm:size-16 dark:border-slate-700 dark:bg-slate-900/90"
            >

              <HeartPulse
                size={30}
                strokeWidth={1.8}
                className="text-primary"
              />

            </div>

          </div>
        </div>
      </div>
    </section>
  )
}