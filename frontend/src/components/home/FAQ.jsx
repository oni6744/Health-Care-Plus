import { useState } from 'react'

import {
  CircleHelp,
  Search,
  Plus,
  MessageCircle,
  SearchX,
  ArrowRight,
  X,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

const categories = [
  'All Questions',
  'General',
  'Appointments',
  'Account',
  'AI Assistant',
  'Privacy',
]

const faqData = [
  {
    id: 1,
    category: 'General',
    question: 'What is Health Care Plus?',
    answer:
      'Health Care Plus is a healthcare platform designed to help patients explore doctors, compare consultation information, manage appointments and access healthcare services. The current version includes a demonstration doctor directory.',
  },
  {
    id: 2,
    category: 'General',
    question: 'Can I explore doctors without an account?',
    answer:
      'Yes. You can browse our demonstration doctor directory, explore medical departments and view consultation information without creating an account.',
  },
  {
    id: 3,
    category: 'Appointments',
    question: 'How can I find a doctor?',
    answer:
      'Use the Find Your Doctor section on the homepage. Enter a doctor name or select a specialty, location and preferred date. Click Search to view matching profiles.',
  },
  {
    id: 4,
    category: 'Appointments',
    question: 'How do I book an appointment?',
    answer:
      'Online appointment booking is currently under development. Once available, patients will be able to choose an available time slot, sign in and confirm their appointment.',
  },
  {
    id: 5,
    category: 'Appointments',
    question: 'Can I cancel or reschedule an appointment?',
    answer:
      'Appointment cancellation and rescheduling are planned features. They will be available through the patient dashboard after the booking system is implemented.',
  },
  {
    id: 6,
    category: 'Appointments',
    question: 'Where can I check consultation fees?',
    answer:
      'Consultation fees are displayed on featured doctor cards and search results. All currently displayed fees and doctor profiles are fictional demonstration data.',
  },
  {
    id: 7,
    category: 'Account',
    question: 'How will I create a patient account?',
    answer:
      'The upcoming registration system will allow patients to create an account using their name, email address and password, followed by email verification.',
  },
  {
    id: 8,
    category: 'Account',
    question: 'Why is email verification required?',
    answer:
      'Email verification will help confirm ownership of your email address during registration. First-time login verification is not part of the current sign-in flow.',
  },
  {
    id: 9,
    category: 'Account',
    question: 'What if I forget my password?',
    answer:
      'The planned Forgot Password feature will allow you to request a password reset through your registered email address.',
  },
  {
    id: 10,
    category: 'AI Assistant',
    question: 'What is CareBot?',
    answer:
      'CareBot is our healthcare assistant interface. The current preview provides predefined answers about website navigation, finding doctors and appointment information.',
  },
  {
    id: 11,
    category: 'AI Assistant',
    question: 'Can CareBot diagnose diseases?',
    answer:
      'No. CareBot cannot diagnose medical conditions, prescribe medication or replace a qualified healthcare professional. It is not an emergency service.',
  },
  {
    id: 12,
    category: 'Privacy',
    question: 'Should I share medical information with CareBot?',
    answer:
      'Please do not share private medical records, passwords, identification numbers or other sensitive personal information with the demonstration assistant.',
  },
  {
    id: 13,
    category: 'Privacy',
    question: 'Who will be able to access my medical records?',
    answer:
      'The planned medical record system will include access controls for patients and authorized healthcare professionals. Medical record storage is not yet available.',
  },
]

export default function FAQ({ onOpenChat }) {
  const [activeCategory, setActiveCategory] =
    useState('All Questions')

  const [openId, setOpenId] = useState(1)

  const [searchTerm, setSearchTerm] = useState('')

  const filteredFAQs = faqData.filter((faq) => {
    const search = searchTerm.trim().toLowerCase()

    const matchesCategory =
      activeCategory === 'All Questions' ||
      faq.category === activeCategory

    const matchesSearch =
      faq.question.toLowerCase().includes(search) ||
      faq.answer.toLowerCase().includes(search) ||
      faq.category.toLowerCase().includes(search)

    return matchesCategory && matchesSearch
  })

  function handleCategory(category) {
    setActiveCategory(category)
    setOpenId(null)
    setSearchTerm('')
  }

  function toggleQuestion(id) {
    setOpenId((previous) =>
      previous === id ? null : id
    )
  }

  function resetFilters() {
    setActiveCategory('All Questions')
    setSearchTerm('')
    setOpenId(1)
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="
        relative overflow-hidden
        border-t border-border
        bg-background
      "
    >

      {/* Background Decoration */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-48 top-20
          size-125 rounded-full
          bg-teal-400/5 blur-3xl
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
            <CircleHelp
              size={17}
              className="text-primary"
              aria-hidden="true"
            />

            <span
              className="
                text-xs font-bold uppercase
                tracking-[0.15em]
                text-accent-foreground
              "
            >
              Frequently Asked Questions
            </span>

          </div>

          <h2
            id="faq-title"
            className="section-title mt-5"
          >
            Have questions?

            <span className="block text-primary">
              We have answers.
            </span>
          </h2>

          <p className="section-description mt-5">
            Find answers to common questions about doctors,
            appointments, accounts and our healthcare assistant.
          </p>

        </div>

        {/* FAQ Search */}

        <div className="mx-auto mt-9 max-w-xl">

          <div className="relative">

            <Search
              size={21}
              aria-hidden="true"
              className="
                pointer-events-none absolute
                left-5 top-1/2
                -translate-y-1/2 text-primary
              "
            />

            <input
              type="search"
              aria-label="Search frequently asked questions"
              placeholder="Search your question..."
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value)
                setOpenId(null)
              }}
              className="
                h-14 w-full rounded-2xl
                border border-border
                bg-card pl-14 pr-12
                text-sm text-foreground
                shadow-soft outline-none
                transition-colors duration-300
                placeholder:text-muted-foreground
                focus:border-primary
                focus:ring-4 focus:ring-primary/10
                [&::-webkit-search-cancel-button]:hidden
              "
            />

            {searchTerm && (

              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchTerm('')}
                className="
                  absolute right-3 top-1/2
                  flex size-9 -translate-y-1/2
                  items-center justify-center
                  rounded-full text-muted-foreground
                  hover:bg-muted
                "
              >
                <X size={17} />
              </button>

            )}

          </div>
        </div>

        {/* Category Filters */}

        <div
          className="
            mt-8 flex flex-wrap
            justify-center gap-2
            sm:gap-3
          "
        >

          {categories.map((category) => (

            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => handleCategory(category)}
              className={`
                rounded-full border
                px-4 py-2.5
                text-xs font-semibold
                transition-all duration-300
                sm:px-5 sm:text-sm
                ${
                  activeCategory === category
                    ? 'border-primary bg-primary text-primary-foreground shadow-md'
                    : 'border-border bg-card text-muted-foreground hover:border-primary hover:text-primary'
                }
              `}
            >
              {category}
            </button>

          ))}

        </div>

        {/* FAQ Accordion */}

        <div className="mx-auto mt-10 max-w-4xl">

          <p
            aria-live="polite"
            className="mb-4 text-sm text-muted-foreground"
          >
            {filteredFAQs.length}{' '}
            {filteredFAQs.length === 1
              ? 'question'
              : 'questions'}
          </p>

          <div className="space-y-4">

            {filteredFAQs.length > 0 ? (

              filteredFAQs.map((faq) => {
                const isOpen = openId === faq.id

                return (
                  <div
                    key={faq.id}
                    className={`
                      overflow-hidden rounded-2xl
                      border bg-card
                      transition-all duration-300
                      ${
                        isOpen
                          ? 'border-primary/60 shadow-card'
                          : 'border-border hover:border-primary/40'
                      }
                    `}
                  >

                    {/* Question */}

                    <h3>

                      <button
                        type="button"
                        id={`faq-question-${faq.id}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${faq.id}`}
                        onClick={() => toggleQuestion(faq.id)}
                        className="
                          flex w-full items-center
                          justify-between gap-5
                          px-5 py-5 text-left
                          focus-visible:outline-offset-[-4px]
                          sm:px-7 sm:py-6
                        "
                      >

                        <span
                          className={`
                            text-sm font-bold
                            leading-6 sm:text-base
                            ${
                              isOpen
                                ? 'text-primary'
                                : 'text-foreground'
                            }
                          `}
                        >
                          {faq.question}
                        </span>

                        <span
                          className={`
                            flex size-9 shrink-0
                            items-center justify-center
                            rounded-full
                            transition-all duration-300
                            ${
                              isOpen
                                ? 'rotate-45 bg-primary text-primary-foreground'
                                : 'bg-muted text-muted-foreground'
                            }
                          `}
                        >
                          <Plus
                            size={19}
                            aria-hidden="true"
                          />
                        </span>

                      </button>

                    </h3>

                    {/* Answer */}

                    <div
                      id={`faq-answer-${faq.id}`}
                      aria-hidden={!isOpen}
                      className={`
                        grid transition-all
                        duration-300 ease-in-out
                        ${
                          isOpen
                            ? 'grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0'
                        }
                      `}
                    >

                      <div className="overflow-hidden">

                        <div className="px-5 pb-6 sm:px-7">

                          <div className="mb-4 h-px bg-border" />

                          <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                            {faq.answer}
                          </p>

                          <span
                            className="
                              mt-4 inline-flex
                              rounded-full bg-accent
                              px-3 py-1
                              text-xs font-semibold
                              text-accent-foreground
                            "
                          >
                            {faq.category}
                          </span>

                        </div>
                      </div>

                    </div>

                  </div>
                )
              })

            ) : (

              <div
                className="
                  rounded-3xl border border-dashed
                  border-border bg-card
                  px-6 py-14 text-center
                "
              >

                <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-muted">

                  <SearchX
                    size={30}
                    className="text-muted-foreground"
                    aria-hidden="true"
                  />

                </div>

                <h3 className="mt-5 text-xl font-bold">
                  No questions found
                </h3>

                <p className="mt-3 text-sm text-muted-foreground">
                  Try another keyword or select a different category.
                </p>

                <Button
                  variant="outline"
                  onClick={resetFilters}
                  className="mt-6"
                >
                  Reset filters
                </Button>

              </div>
            )}

          </div>

          {/* CareBot Support Card */}

          <div
            className="
              mt-10 flex flex-col
              items-center justify-between gap-6
              rounded-3xl border border-teal-200
              bg-linear-to-r
              from-teal-50 to-cyan-50
              p-7 text-center
              dark:border-teal-900
              dark:from-teal-950/60
              dark:to-cyan-950/40
              sm:flex-row sm:text-left
            "
          >

            <div className="flex flex-col items-center gap-4 sm:flex-row">

              <div
                className="
                  flex size-14 shrink-0
                  items-center justify-center
                  rounded-2xl bg-teal-700
                  text-white
                "
              >
                <MessageCircle
                  size={27}
                  aria-hidden="true"
                />
              </div>

              <div>

                <h3 className="text-lg font-bold text-foreground">
                  Still have questions?
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  Explore the CareBot preview for more guidance.
                </p>

              </div>

            </div>

            <Button
              type="button"
              onClick={onOpenChat}
              className="group shrink-0 gap-2"
            >

              Ask CareBot

              <ArrowRight
                aria-hidden="true"
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-1
                "
              />

            </Button>

          </div>

        </div>
      </div>
    </section>
  )
}
