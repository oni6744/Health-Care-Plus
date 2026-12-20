import { Dialog } from 'radix-ui'

import {
  ArrowUpRight,
  MapPin,
  CalendarDays,
  BriefcaseMedical,
  GraduationCap,
  Stethoscope,
  X,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { doctors } from '@/data/doctors'

// Responsive doctor portraits

import doctorOneSmall from '@/assets/images/doctors/doctor-1-350.webp'
import doctorOneLarge from '@/assets/images/doctors/doctor-1-700.webp'

import doctorTwoSmall from '@/assets/images/doctors/doctor-2-350.webp'
import doctorTwoLarge from '@/assets/images/doctors/doctor-2-700.webp'

import doctorThreeSmall from '@/assets/images/doctors/doctor-3-350.webp'
import doctorThreeLarge from '@/assets/images/doctors/doctor-3-700.webp'

// Featured doctors

const featuredDoctors = doctors.filter((doctor) =>
  [1, 2, 3].includes(doctor.id)
)

// Doctor portrait configuration

const doctorPortraits = {
  1: {
    small: doctorOneSmall,
    large: doctorOneLarge,
  },

  2: {
    small: doctorTwoSmall,
    large: doctorTwoLarge,
  },

  3: {
    small: doctorThreeSmall,
    large: doctorThreeLarge,
  },
}

const weekDays = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

// Responsive doctor photo

function DoctorPhoto({ doctor }) {
  const portrait = doctorPortraits[doctor.id]

  if (!portrait) {
    return (
      <div
        className="
          flex aspect-square w-full
          items-center justify-center
          bg-teal-50 text-teal-600
          dark:bg-teal-950/40 dark:text-teal-400
        "
      >
        <Stethoscope
          className="size-16"
          aria-hidden="true"
        />
      </div>
    )
  }

  return (
    <img
      src={portrait.large}
      srcSet={`
        ${portrait.small} 350w,
        ${portrait.large} 700w
      `}
      sizes="
        auto,
        (max-width: 639px) 90vw,
        (max-width: 1023px) 45vw,
        380px
      "
      width={700}
      height={700}
      alt={doctor.name}
      loading="lazy"
      decoding="async"
      className="
        aspect-square w-full
        object-cover object-center
        transition-transform duration-500
        motion-safe:group-hover:scale-105
      "
    />
  )
}


function DoctorProfile({ doctor }) {
  return (
    <Dialog.Root>

      <Dialog.Trigger asChild>

        <Button
          variant="outline"
          className="
            w-full gap-2
            hover:border-primary
            hover:text-primary
          "
        >
          View Profile

          <ArrowUpRight aria-hidden="true" />
        </Button>

      </Dialog.Trigger>

      <Dialog.Portal>

        <Dialog.Overlay
          className="
            fixed inset-0 z-60
            bg-slate-950/60
            backdrop-blur-sm
          "
        />

        <Dialog.Content
          className="
            fixed left-1/2 top-1/2 z-70
            max-h-[90vh] w-[92%] max-w-lg
            -translate-x-1/2 -translate-y-1/2
            overflow-y-auto
            rounded-3xl border border-border
            bg-card p-6 text-card-foreground
            shadow-floating
            sm:p-8
          "
        >

          {/* Close Button */}

          <Dialog.Close
            aria-label="Close doctor profile"
            className="
              absolute right-5 top-5
              flex size-10 items-center
              justify-center rounded-full
              bg-muted text-foreground
              transition-colors
              hover:bg-accent
            "
          >
            <X size={20} />
          </Dialog.Close>

          {/* Doctor Information */}

          <div className="flex flex-col items-center text-center">

            <div className="size-28 overflow-hidden rounded-full border-4 border-accent">

              <DoctorPhoto doctor={doctor} />

            </div>

            <Dialog.Title
              className="mt-5 text-2xl font-bold"
            >
              {doctor.name}
            </Dialog.Title>

            <Dialog.Description
              className="mt-2 font-semibold text-primary"
            >
              {doctor.specialty}
            </Dialog.Description>

            <p className="mt-2 text-sm text-muted-foreground">
              {doctor.qualification}
            </p>

          </div>

          {/* Profile Details */}

          <div className="mt-7 space-y-5">

            <div className="flex items-center justify-between gap-3">

              <span className="flex items-center gap-2 text-sm text-muted-foreground">

                <MapPin size={18} />

                Location

              </span>

              <span className="text-sm font-semibold">
                {doctor.location}
              </span>

            </div>

            <div className="flex items-center justify-between gap-3">

              <span className="flex items-center gap-2 text-sm text-muted-foreground">

                <BriefcaseMedical size={18} />

                Experience

              </span>

              <span className="text-sm font-semibold">
                {doctor.experience} Years
              </span>

            </div>

            <div className="flex items-center justify-between gap-3">

              <span className="flex items-center gap-2 text-sm text-muted-foreground">

                <GraduationCap size={18} />

                Qualification

              </span>

              <span className="text-sm font-semibold">
                {doctor.qualification}
              </span>

            </div>

          </div>

          {/* Weekly Schedule */}

          <div className="mt-7 border-t border-border pt-6">

            <h3 className="flex items-center gap-2 text-base font-bold">

              <CalendarDays
                size={19}
                className="text-primary"
              />

              Weekly Schedule

            </h3>

            <div className="mt-4 flex flex-wrap gap-2">

              {doctor.availableDays.map((day) => (
                <span
                  key={day}
                  className="
                    rounded-lg bg-accent
                    px-3 py-2 text-xs
                    font-semibold
                    text-accent-foreground
                  "
                >
                  {weekDays[day]}
                </span>
              ))}

            </div>

          </div>

          {/* Consultation Fee */}

          <div className="mt-7 flex items-center justify-between rounded-2xl bg-muted p-5">

            <span className="text-sm font-medium text-muted-foreground">
              Consultation Fee
            </span>

            <span className="text-2xl font-bold text-primary">
              ৳{doctor.fee.toLocaleString('en-BD')}
            </span>

          </div>

          <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">
            Fictional demonstration profile.
            Appointment booking is not yet available.
          </p>

        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export default function FeaturedDoctors() {
  return (
    <section
      id="featured-doctors"
      aria-labelledby="featured-doctors-title"
      className="
        relative overflow-hidden
        border-y border-border
        bg-linear-to-b
        from-teal-50/60 to-background
        dark:from-teal-950/20
        dark:to-background
      "
    >

      <div className="page-container section-spacing">

        {/* Section Heading */}

        <div className="mx-auto max-w-2xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2">

            <Stethoscope
              size={17}
              className="text-primary"
              aria-hidden="true"
            />

            <span className="text-xs font-bold uppercase tracking-[0.15em] text-accent-foreground">
              Featured Doctors
            </span>

          </div>

          <h2
            id="featured-doctors-title"
            className="section-title mt-5"
          >
            Meet our{' '}
            <span className="text-primary">
              specialists
            </span>
          </h2>

          <p className="section-description mt-4">
            Explore doctor profiles, compare consultation
            fees and find the right specialist for your needs.
          </p>

        </div>

        {/* Doctor Cards */}

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

          {featuredDoctors.map((doctor) => (

            <article
              key={doctor.id}
              className="
                health-card group
                flex flex-col overflow-hidden
              "
            >

              {/* Doctor Photograph */}

              <div className="relative overflow-hidden bg-muted">

                <DoctorPhoto doctor={doctor} />

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute inset-0
                    bg-linear-to-t
                    from-slate-950/15
                    via-transparent to-transparent
                  "
                />

                {/* Specialty Badge */}

                <div
                  className="
                    absolute bottom-5 left-5
                    rounded-full
                    border border-white/50
                    bg-white/95 px-4 py-2
                    text-xs font-bold text-teal-800
                    shadow-sm backdrop-blur-md
                    dark:border-slate-700
                    dark:bg-slate-900/95
                    dark:text-teal-300
                  "
                >
                  {doctor.specialty}
                </div>

              </div>

              {/* Doctor Details */}

              <div className="flex flex-1 flex-col p-6">

                <h3 className="text-xl font-bold tracking-tight text-foreground">
                  {doctor.name}
                </h3>

                <p className="mt-2 text-sm font-medium text-muted-foreground">
                  {doctor.qualification}
                </p>

                <div className="mt-5 space-y-3">

                  <div className="flex items-center gap-2.5">

                    <BriefcaseMedical
                      size={17}
                      className="text-primary"
                      aria-hidden="true"
                    />

                    <span className="text-sm text-muted-foreground">
                      {doctor.experience} years of experience
                    </span>

                  </div>

                  <div className="flex items-center gap-2.5">

                    <MapPin
                      size={17}
                      className="text-primary"
                      aria-hidden="true"
                    />

                    <span className="text-sm text-muted-foreground">
                      {doctor.location}, Bangladesh
                    </span>

                  </div>

                </div>

                {/* Consultation Fee */}

                <div className="my-6 flex items-center justify-between border-y border-border py-4">

                  <span className="text-sm text-muted-foreground">
                    Consultation Fee
                  </span>

                  <span className="text-xl font-bold text-primary">
                    ৳{doctor.fee.toLocaleString('en-BD')}
                  </span>

                </div>

                {/* Profile Action */}

                <div className="mt-auto">
                  <DoctorProfile doctor={doctor} />
                </div>

              </div>
            </article>

          ))}

        </div>

        {/* Browse Doctors */}

        <div className="mt-10 text-center">

          <Button
            asChild
            size="lg"
            className="group shadow-lg shadow-teal-700/15"
          >
            <a href="#doctor-search">

              Search All Doctors

              <ArrowUpRight
                aria-hidden="true"
                className="
                  transition-transform
                  motion-safe:group-hover:translate-x-0.5
                "
              />

            </a>
          </Button>

          <p className="mt-5 text-xs text-muted-foreground">
            These fictional profiles and generated photographs
            are for demonstration purposes.
          </p>

        </div>

      </div>

    </section>
  )
}