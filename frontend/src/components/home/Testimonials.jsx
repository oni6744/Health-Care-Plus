import { useEffect, useState } from 'react'

import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  MessageSquareHeart,
  Pause,
  Play,
} from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Nusrat Ahmed',
    initials: 'NA',
    location: 'Dhaka',
    rating: 5,
    review:
      'Finding a specialist was simple. I could explore doctor profiles, compare consultation fees and check schedules in one place.',
    service: 'Cardiology',
    color:
      'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300',
  },
  {
    id: 2,
    name: 'Tanvir Hasan',
    initials: 'TH',
    location: 'Chattogram',
    rating: 5,
    review:
      'The doctor search was easy to use. Filtering by location and specialty helped me narrow down my options quickly.',
    service: 'General Medicine',
    color:
      'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
  },
  {
    id: 3,
    name: 'Sadia Rahman',
    initials: 'SR',
    location: 'Rajshahi',
    rating: 4,
    review:
      'I liked being able to explore the different medical departments and read doctor qualifications before making a decision.',
    service: 'Pediatrics',
    color:
      'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300',
  },
  {
    id: 4,
    name: 'Mahmud Karim',
    initials: 'MK',
    location: 'Sylhet',
    rating: 5,
    review:
      'The website is comfortable to use on my phone. The consultation information is clearly organized and easy to understand.',
    service: 'Orthopedics',
    color:
      'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  },
  {
    id: 5,
    name: 'Afsana Islam',
    initials: 'AI',
    location: 'Khulna',
    rating: 5,
    review:
      'Being able to browse doctor information without creating an account first made the whole experience convenient.',
    service: 'Gynecology',
    color:
      'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
  },
  {
    id: 6,
    name: 'Fahim Chowdhury',
    initials: 'FC',
    location: 'Dhaka',
    rating: 4,
    review:
      'The weekly schedules and consultation fees made it easier to compare doctors and plan a suitable time for a visit.',
    service: 'Dentistry',
    color:
      'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300',
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const [isPaused, setIsPaused] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const [isHovered, setIsHovered] = useState(false)

  const [hasFocus, setHasFocus] = useState(false)

  const total = testimonials.length

  function nextSlide() {
    setCurrentIndex((previous) => (previous + 1) % total)
  }

  function previousSlide() {
    setCurrentIndex(
      (previous) => (previous - 1 + total) % total
    )
  }

  useEffect(() => {
    if (isPaused || isHovered || hasFocus) {
      return
    }

    const timer = setInterval(() => {
      setCurrentIndex((previous) => (previous + 1) % total)
    }, 6000)

    return () => clearInterval(timer)
  }, [isPaused, isHovered, hasFocus, total])

  const visibleTestimonials = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % total],
    testimonials[(currentIndex + 2) % total],
  ]

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      className="
        relative overflow-hidden
        border-y border-border
        bg-linear-to-br
        from-teal-50/60 via-white to-blue-50/60
        dark:from-teal-950/25
        dark:via-slate-950
        dark:to-blue-950/25
      "
    >

      {/* Background Decorations */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-40 -top-40
          size-125 rounded-full
          bg-teal-400/10 blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-40 -right-40
          size-125 rounded-full
          bg-blue-400/10 blur-3xl
        "
      />

      <div className="page-container section-spacing relative">

        {/* Section Header */}

        <div className="mx-auto max-w-2xl text-center">

          <div
            className="
              inline-flex items-center gap-2
              rounded-full bg-accent
              px-4 py-2
            "
          >
            <MessageSquareHeart
              size={17}
              className="text-primary"
              aria-hidden="true"
            />

            <span
              className="
                text-xs font-bold
                uppercase tracking-[0.15em]
                text-accent-foreground
              "
            >
              Patient Testimonials
            </span>

          </div>

          <h2
            id="testimonials-title"
            className="section-title mt-5"
          >
            Stories from our{' '}
            <span className="text-primary">
              patients
            </span>
          </h2>

          <p className="section-description mt-5">
            Discover what the healthcare experience could
            look like through these illustrative patient stories.
          </p>

          <span
            className="
              mt-4 inline-block
              rounded-full bg-amber-100
              px-3 py-1.5 text-xs font-semibold
              text-amber-900
              dark:bg-amber-950
              dark:text-amber-300
            "
          >
            Demo content — fictional reviews
          </span>

        </div>

        {/* Testimonial Carousel */}

        <div
          className="mt-12"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setHasFocus(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setHasFocus(false)
            }
          }}
        >

          <div
            aria-live={
              isPaused || isHovered || hasFocus
                ? 'polite'
                : 'off'
            }
            className="
              grid grid-cols-1
              gap-6 md:grid-cols-2
              lg:grid-cols-3
            "
          >

            {visibleTestimonials.map((testimonial, index) => (

              <article
                key={`${currentIndex}-${testimonial.id}`}
                className={`
                  health-card relative
                  flex-col p-7
                  motion-safe:animate-fade-in
                  ${index === 0 ? 'flex' : ''}
                  ${index === 1 ? 'hidden md:flex' : ''}
                  ${index === 2 ? 'hidden lg:flex' : ''}
                `}
              >

                {/* Quote Icon */}

                <Quote
                  size={52}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="
                    absolute right-6 top-6
                    text-teal-100
                    dark:text-teal-900/70
                  "
                />

                {/* Star Rating */}

                <div
                  className="flex items-center gap-1"
                  role="img"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >

                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star
                      key={star}
                      size={18}
                      aria-hidden="true"
                      className={
                        star < testimonial.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300 dark:text-slate-600'
                      }
                    />
                  ))}

                </div>

                {/* Review */}

                <blockquote
                  className="
                    relative mt-7 mb-8
                    flex-1 text-base
                    leading-8 text-muted-foreground
                  "
                >
                  “{testimonial.review}”
                </blockquote>

                {/* Patient Information */}

                <div
                  className="
                    mt-auto flex items-center
                    gap-4 border-t
                    border-border pt-6
                  "
                >

                  <div
                    aria-hidden="true"
                    className={`
                      flex size-13 shrink-0
                      items-center justify-center
                      rounded-full
                      text-sm font-bold
                      ${testimonial.color}
                    `}
                  >
                    {testimonial.initials}
                  </div>

                  <div>

                    <h3 className="text-base font-bold text-foreground">
                      {testimonial.name}
                    </h3>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {testimonial.location}, Bangladesh
                    </p>

                  </div>

                </div>

                {/* Department Badge */}

                <div className="mt-5">

                  <span
                    className="
                      inline-flex rounded-full
                      bg-accent px-3 py-1.5
                      text-xs font-semibold
                      text-accent-foreground
                    "
                  >
                    {testimonial.service}
                  </span>

                </div>

              </article>

            ))}

          </div>

          {/* Carousel Controls */}

          <div
            className="
              mt-10 flex flex-wrap
              items-center justify-center
              gap-4 sm:gap-6
            "
          >

            {/* Previous Button */}

            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous testimonial"
              className="
                flex size-11
                items-center justify-center
                rounded-full border border-border
                bg-card text-foreground
                shadow-soft transition-colors
                hover:border-primary
                hover:bg-primary
                hover:text-primary-foreground
              "
            >
              <ChevronLeft size={21} />
            </button>

            {/* Pagination */}

            <div className="flex items-center gap-1">

              {testimonials.map((testimonial, index) => (

                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={
                    currentIndex === index
                      ? 'true'
                      : undefined
                  }
                  className="flex min-h-8 min-w-6 items-center justify-center rounded-full"
                >
                  <span
                    className={`
                      block h-2.5 rounded-full
                      transition-all duration-300
                      ${
                        currentIndex === index
                          ? 'w-7 bg-primary'
                          : 'w-2.5 bg-slate-300 dark:bg-slate-600'
                      }
                    `}
                  />
                </button>

              ))}

            </div>

            {/* Next Button */}

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="
                flex size-11
                items-center justify-center
                rounded-full border border-border
                bg-card text-foreground
                shadow-soft transition-colors
                hover:border-primary
                hover:bg-primary
                hover:text-primary-foreground
              "
            >
              <ChevronRight size={21} />
            </button>

            {/* Pause and Resume */}

            <button
              type="button"
              onClick={() => setIsPaused((previous) => !previous)}
              aria-label={
                isPaused
                  ? 'Resume automatic sliding'
                  : 'Pause automatic sliding'
              }
              className="
                flex size-11
                items-center justify-center
                rounded-full bg-accent
                text-accent-foreground
                transition-colors
                hover:bg-primary
                hover:text-primary-foreground
              "
            >
              {isPaused ? (
                <Play size={17} />
              ) : (
                <Pause size={17} />
              )}
            </button>

          </div>

        </div>
      </div>
    </section>
  )
}