import { lazy } from 'react'
import { useOutletContext } from 'react-router'

import {
  Stethoscope,
  CalendarDays,
  FileHeart,
} from 'lucide-react'

import HeroSection from '@/components/home/HeroSection'
import DoctorSearch from '@/components/home/DoctorSearch'
import FeaturedDoctors from '@/components/home/FeaturedDoctors'
import HowItWorks from '@/components/home/HowItWorks'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import Testimonials from '@/components/home/Testimonials'
import AIAssistant from '@/components/home/AIAssistant'
import DeferredSection from '@/components/shared/DeferredSection'
import AppointmentCTA from '@/components/home/AppointmentCTA'

const FAQ = lazy(() =>
  import('@/components/home/FAQ')
)
const services = [
  {
    id: 1,
    icon: Stethoscope,
    title: 'Find a Doctor',
    description:
      'Explore doctors by specialty and find care that fits your needs.',
  },
  {
    id: 2,
    icon: CalendarDays,
    title: 'Book Appointments',
    description:
      'Choose a convenient time and manage your upcoming appointments.',
  },
  {
    id: 3,
    icon: FileHeart,
    title: 'Health Records',
    description:
      'Keep your medical records and prescriptions organized in one place.',
  },
]

export default function Home() {
  const { openChat } = useOutletContext()

  return (
    <main>

      {/* Hero Section */}

      <HeroSection />

      {/* Doctor Search and Medical Departments */}

      <DoctorSearch />

      {/* Featured Doctors */}

      <FeaturedDoctors />

      {/* Healthcare Services */}

      <section
        id="services"
        className="page-container section-spacing"
      >

        <div className="mx-auto max-w-2xl text-center">

          <p
            className="
              text-sm font-semibold
              uppercase tracking-[0.18em]
              text-primary
            "
          >
            Our Services
          </p>

          <h2 className="section-title mt-3">
            Healthcare made simple
          </h2>

          <p className="section-description mt-5">
            Discover the services designed to make
            managing your healthcare easier.
          </p>

        </div>

        <div
          className="
            mt-12 grid grid-cols-1
            gap-6 md:grid-cols-3
          "
        >

          {services.map((service) => {
            const Icon = service.icon

            return (
              <article
                key={service.id}
                className="health-card group p-7"
              >

                <div
                  className="
                    flex size-14 items-center
                    justify-center rounded-2xl
                    bg-accent text-accent-foreground
                    transition-colors duration-300
                    group-hover:bg-primary
                    group-hover:text-primary-foreground
                  "
                >
                  <Icon
                    size={26}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {service.description}
                </p>

              </article>
            )
          })}

        </div>
      </section>

      {/* How It Works */}

      <HowItWorks />

      {/* Why Choose Us */}

      <WhyChooseUs />

      {/* Development Testimonials */}

      {import.meta.env.DEV && <Testimonials />}

      {/* AI Assistant */}

      <AIAssistant onOpenChat={openChat} />

      {/* Frequently Asked Questions */}

      <DeferredSection
  sectionId="faq"
  mobileHeight={1450}
  desktopHeight={1100}
  rootMargin="800px 0px"
>
  <FAQ onOpenChat={openChat} />
</DeferredSection>

      {/* Appointment Call to Action */}

      <AppointmentCTA onOpenChat={openChat} />

    </main>
  )
}