import {
  HeartPulse,
  Brain,
  Sparkles,
  Bone,
  Baby,
  Stethoscope,
  Venus,
  Smile,
  ArrowUpRight,
} from 'lucide-react'

import { doctors } from '@/data/doctors'

const departments = [
  {
    id: 1,
    name: 'Cardiology',
    description: 'Heart and cardiovascular care',
    icon: HeartPulse,
    color:
      'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400',
  },
  {
    id: 2,
    name: 'Neurology',
    description: 'Brain and nervous system care',
    icon: Brain,
    color:
      'bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400',
  },
  {
    id: 3,
    name: 'Dermatology',
    description: 'Skin, hair and nail care',
    icon: Sparkles,
    color:
      'bg-orange-50 text-orange-600 dark:bg-orange-950/60 dark:text-orange-400',
  },
  {
    id: 4,
    name: 'Orthopedics',
    description: 'Bone and joint care',
    icon: Bone,
    color:
      'bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400',
  },
  {
    id: 5,
    name: 'Pediatrics',
    description: 'Healthcare for children',
    icon: Baby,
    color:
      'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400',
  },
  {
    id: 6,
    name: 'General Medicine',
    description: 'Everyday health consultations',
    icon: Stethoscope,
    color:
      'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-400',
  },
  {
    id: 7,
    name: 'Gynecology',
    description: "Women's reproductive health",
    icon: Venus,
    color:
      'bg-pink-50 text-pink-600 dark:bg-pink-950/60 dark:text-pink-400',
  },
  {
    id: 8,
    name: 'Dentistry',
    description: 'Dental and oral healthcare',
    icon: Smile,
    color:
      'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-400',
  },
]

export default function MedicalDepartments({
  onSelectSpecialty,
}) {
  return (
    <section
      id="departments"
      aria-labelledby="departments-title"
      className="page-container section-spacing"
    >

      {/* Section Heading */}

      <div className="mx-auto max-w-2xl text-center">

        <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2">

          <Stethoscope
            size={16}
            className="text-primary"
            aria-hidden="true"
          />

          <span className="text-xs font-bold uppercase tracking-[0.15em] text-accent-foreground">
            Medical Departments
          </span>

        </div>

        <h2
          id="departments-title"
          className="section-title mt-5"
        >
          Browse by{' '}
          <span className="text-primary">
            specialty
          </span>
        </h2>

        <p className="section-description mt-4">
          Explore our medical departments and find a doctor
          who matches your healthcare needs.
        </p>

      </div>

      {/* Department Cards */}

      <div
        className="
          mt-12 grid grid-cols-1
          gap-5 sm:grid-cols-2
          lg:grid-cols-4
        "
      >
        {departments.map((department) => {
          const Icon = department.icon

          const doctorCount = doctors.filter(
            (doctor) =>
              doctor.specialty === department.name
          ).length

          return (
            <button
              key={department.id}
              type="button"
              onClick={() =>
                onSelectSpecialty(department.name)
              }
              aria-label={`Find doctors in ${department.name}`}
              className="
                health-card group
                relative flex h-full
                flex-col items-start
                overflow-hidden
                p-6 text-left
              "
            >

              {/* Department Icon */}

              <span
                className={`
                  flex size-16
                  items-center justify-center
                  rounded-2xl
                  transition-transform duration-300
                  motion-safe:group-hover:scale-110
                  ${department.color}
                `}
              >
                <Icon
                  size={31}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>

              {/* Arrow */}

              <span
                className="
                  absolute right-5 top-5
                  flex size-9
                  items-center justify-center
                  rounded-full
                  bg-muted
                  text-muted-foreground
                  transition-all duration-300
                  group-hover:bg-primary
                  group-hover:text-primary-foreground
                "
              >
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    motion-safe:group-hover:translate-x-0.5
                    motion-safe:group-hover:-translate-y-0.5
                  "
                />
              </span>

              {/* Department Name */}

              <span
                className="
                  mt-6 text-lg font-bold
                  text-foreground
                  transition-colors duration-300
                  group-hover:text-primary
                "
              >
                {department.name}
              </span>

              {/* Description */}

              <span
                className="
                  mt-2 mb-6 text-sm
                  leading-6 text-muted-foreground
                "
              >
                {department.description}
              </span>

              {/* Doctor Count */}

              <span
                className="
                  mt-auto flex w-full
                  items-center justify-between
                  border-t border-border
                  pt-4
                "
              >
                <span className="text-sm font-medium text-muted-foreground">
                  {doctorCount}{' '}
                  {doctorCount === 1 ? 'Doctor' : 'Doctors'}
                </span>

                <span className="text-xs font-bold text-primary">
                  View doctors
                </span>
              </span>

              {/* Bottom Accent */}

              <span
                aria-hidden="true"
                className="
                  absolute bottom-0 left-0
                  h-1 w-full
                  origin-left scale-x-0
                  bg-linear-to-r
                  from-teal-500 to-blue-500
                  transition-transform duration-300
                  group-hover:scale-x-100
                "
              />

            </button>
          )
        })}
      </div>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        Doctor counts are based on fictional demonstration data.
      </p>

    </section>
  )
}