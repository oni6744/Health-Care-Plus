import { useState } from 'react'
import MedicalDepartments from '@/components/home/MedicalDepartments'

import {
  Search,
  Stethoscope,
  MapPin,
  CalendarDays,
  UserRound,
  RotateCcw,
  SearchX,
  BriefcaseMedical,
  SlidersHorizontal,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

import {
  doctors,
  specialties,
  locations,
} from '@/data/doctors'

const initialFilters = {
  name: '',
  specialty: '',
  location: '',
  date: '',
}

const fieldClass = `
  h-12 w-full min-w-0 rounded-xl
  border border-border
  bg-background
  pl-11 pr-3
  text-sm text-foreground
  outline-none
  transition-colors duration-200
  placeholder:text-muted-foreground
  hover:border-primary/50
  focus:border-primary
  focus:ring-2 focus:ring-primary/20
`

function getToday() {
  const today = new Date()

  const year = today.getFullYear()

  const month = String(
    today.getMonth() + 1
  ).padStart(2, '0')

  const day = String(
    today.getDate()
  ).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export default function DoctorSearch() {
  const [filters, setFilters] = useState(initialFilters)

  const [results, setResults] = useState([])

  const [hasSearched, setHasSearched] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }))

    setHasSearched(false)
  }

  function handleSearch(event) {
    event.preventDefault()

    const searchName = filters.name
      .trim()
      .toLowerCase()

    const selectedDay = filters.date
      ? new Date(`${filters.date}T12:00:00`).getDay()
      : null

    const filteredDoctors = doctors.filter((doctor) => {
      const matchesName = doctor.name
        .toLowerCase()
        .includes(searchName)

      const matchesSpecialty =
        !filters.specialty ||
        doctor.specialty === filters.specialty

      const matchesLocation =
        !filters.location ||
        doctor.location === filters.location

      const matchesDate =
        selectedDay === null ||
        doctor.availableDays.includes(selectedDay)

      return (
        matchesName &&
        matchesSpecialty &&
        matchesLocation &&
        matchesDate
      )
    })

    setResults(filteredDoctors)
    setHasSearched(true)
  }

  function handleReset() {
    setFilters(initialFilters)
    setResults([])
    setHasSearched(false)
  }
  function handleSpecialtySelect(specialty) {
  const selectedFilters = {
    ...initialFilters,
    specialty,
  }

  const matchingDoctors = doctors.filter(
    (doctor) => doctor.specialty === specialty
  )

  setFilters(selectedFilters)
  setResults(matchingDoctors)
  setHasSearched(true)

  const searchSection = document.getElementById(
    'doctor-search'
  )

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  searchSection?.scrollIntoView({
    behavior: reduceMotion ? 'instant' : 'smooth',
    block: 'start',
  })
}
  return (
    <section
      id="doctor-search"
      aria-labelledby="doctor-search-title"
      className="relative z-10 scroll-mt-24"
    >
      <div className="page-container">

        <div
          className="
            relative -mt-6
            rounded-3xl
            border border-border
            bg-card p-5
            shadow-floating
            sm:p-7 lg:-mt-10 lg:p-8
          "
        >

          {/* Section Header */}

          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-3">

              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary">

                <SlidersHorizontal
                  size={22}
                  aria-hidden="true"
                />

              </div>

              <div>

                <h2
                  id="doctor-search-title"
                  className="text-xl font-bold text-foreground sm:text-2xl"
                >
                  Find your doctor
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Search by specialty, location or date.
                </p>

              </div>

            </div>

            <button
              type="button"
              onClick={handleReset}
              className="
                flex items-center gap-2
                rounded-lg px-2 py-2
                text-sm font-semibold
                text-muted-foreground
                transition-colors
                hover:text-primary
              "
            >
              <RotateCcw
                size={15}
                aria-hidden="true"
              />

              Clear filters
            </button>

          </div>

          {/* Search Form */}

          <form
            onSubmit={handleSearch}
            className="
              grid grid-cols-1
              items-end gap-4
              sm:grid-cols-2
              xl:grid-cols-[1.2fr_1fr_1fr_1fr_auto]
            "
          >

            {/* Doctor Name */}

            <div className="min-w-0">

              <label
                htmlFor="doctor-name"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                Doctor Name
              </label>

              <div className="relative">

                <UserRound
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary"
                />

                <input
                  id="doctor-name"
                  name="name"
                  type="search"
                  value={filters.name}
                  onChange={handleChange}
                  placeholder="Search doctor"
                  maxLength={100}
                  className={fieldClass}
                />

              </div>

            </div>

            {/* Specialty */}

            <div className="min-w-0">

              <label
                htmlFor="specialty"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                Specialty
              </label>

              <div className="relative">

                <Stethoscope
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary"
                />

                <select
                  id="specialty"
                  name="specialty"
                  value={filters.specialty}
                  onChange={handleChange}
                  className={`${fieldClass} cursor-pointer`}
                >
                  <option value="">
                    All specialties
                  </option>

                  {specialties.map((specialty) => (
                    <option
                      key={specialty}
                      value={specialty}
                    >
                      {specialty}
                    </option>
                  ))}
                </select>

              </div>

            </div>

            {/* Location */}

            <div className="min-w-0">

              <label
                htmlFor="location"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                Location
              </label>

              <div className="relative">

                <MapPin
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary"
                />

                <select
                  id="location"
                  name="location"
                  value={filters.location}
                  onChange={handleChange}
                  className={`${fieldClass} cursor-pointer`}
                >
                  <option value="">
                    All locations
                  </option>

                  {locations.map((location) => (
                    <option
                      key={location}
                      value={location}
                    >
                      {location}
                    </option>
                  ))}
                </select>

              </div>

            </div>

            {/* Appointment Date */}

            <div className="min-w-0">

              <label
                htmlFor="appointment-date"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                Appointment Date
              </label>

              <div className="relative">

                <CalendarDays
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary"
                />

                <input
                  id="appointment-date"
                  name="date"
                  type="date"
                  min={getToday()}
                  value={filters.date}
                  onChange={handleChange}
                  className={`${fieldClass} cursor-pointer`}
                />

              </div>

            </div>

            {/* Search Button */}

            <Button
              type="submit"
              className="
                h-12 w-full gap-2
                px-6
                shadow-lg shadow-teal-700/15
                sm:col-span-2
                xl:col-span-1
              "
            >
              <Search aria-hidden="true" />

              Search
            </Button>

          </form>

          <p className="mt-4 text-xs text-muted-foreground">
            Demo directory — fictional doctors and sample schedules.
          </p>

          {/* Search Results */}

          <div aria-live="polite">

            {hasSearched && (

              <div className="mt-8 animate-fade-in border-t border-border pt-7">

                {results.length > 0 ? (

                  <>
                    <div className="mb-6 flex items-center gap-3">

                      <h3 className="text-lg font-bold">
                        Search Results
                      </h3>

                      <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                        {results.length} found
                      </span>

                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                      {results.map((doctor) => (

                        <article
                          key={doctor.id}
                          className="health-card p-5"
                        >

                          <div className="flex items-center gap-4">

                            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary">

                              <UserRound
                                size={27}
                                aria-hidden="true"
                              />

                            </div>

                            <div>

                              <h4 className="font-bold text-foreground">
                                {doctor.name}
                              </h4>

                              <p className="mt-1 text-sm font-semibold text-primary">
                                {doctor.specialty}
                              </p>

                            </div>
                          </div>

                          <p className="mt-4 text-sm text-muted-foreground">
                            {doctor.qualification}
                          </p>

                          <div className="mt-4 space-y-3">

                            <div className="flex items-center gap-2 text-sm text-muted-foreground">

                              <MapPin
                                size={16}
                                aria-hidden="true"
                              />

                              {doctor.location}

                            </div>

                            <div className="flex items-center gap-2 text-sm text-muted-foreground">

                              <BriefcaseMedical
                                size={16}
                                aria-hidden="true"
                              />

                              {doctor.experience} years of experience

                            </div>

                          </div>

                          <div className="mt-5 flex items-center justify-between border-t border-border pt-4">

                            <span className="text-sm text-muted-foreground">
                              Consultation fee
                            </span>

                            <span className="text-lg font-bold text-primary">
                              ৳{doctor.fee.toLocaleString('en-BD')}
                            </span>

                          </div>

                        </article>

                      ))}

                    </div>
                  </>

                ) : (

                  <div className="py-10 text-center">

                    <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-muted">

                      <SearchX
                        size={30}
                        className="text-muted-foreground"
                        aria-hidden="true"
                      />

                    </div>

                    <h3 className="mt-5 text-xl font-bold">
                      No doctors found
                    </h3>

                    <p className="mt-2 text-sm text-muted-foreground">
                      Try another specialty, location or appointment date.
                    </p>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleReset}
                      className="mt-5"
                    >
                      <RotateCcw aria-hidden="true" />

                      Reset Search
                    </Button>

                  </div>

                )}

              </div>

            )}

          </div>

               </div>

      </div>

      <MedicalDepartments
        onSelectSpecialty={handleSpecialtySelect}
      />

    </section>
  )
}