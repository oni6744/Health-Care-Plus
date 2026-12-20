import {
  Bot,
  Sparkles,
  MessageCircle,
  CalendarDays,
  Stethoscope,
  ShieldCheck,
  ArrowRight,
  UserRound,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

const features = [
  {
    id: 1,
    icon: Stethoscope,
    title: 'Doctor Discovery',
    description:
      'Get guidance on finding doctors and exploring specialties.',
  },
  {
    id: 2,
    icon: CalendarDays,
    title: 'Appointment Guidance',
    description:
      'Learn how appointment scheduling works.',
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: 'Privacy Awareness',
    description:
      'Explore the assistant without sharing personal medical details.',
  },
]

export default function AIAssistant({ onOpenChat }) {
  return (
    <section
      id="ai-assistant"
      aria-labelledby="ai-assistant-title"
      className="page-container section-spacing"
    >

      <div
        className="
          relative overflow-hidden
          rounded-[2rem] border border-teal-200
          bg-linear-to-br
          from-teal-50 via-white to-blue-50
          px-6 py-14
          dark:border-teal-900
          dark:from-teal-950/70
          dark:via-slate-900
          dark:to-blue-950/50
          sm:px-10
          lg:px-16 lg:py-20
        "
      >

        {/* Background Decorations */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-32 -top-32 size-96
            rounded-full bg-teal-400/15 blur-3xl
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-32 -left-32 size-96
            rounded-full bg-blue-400/10 blur-3xl
          "
        />

        <div
          className="
            relative grid items-center
            gap-14 lg:grid-cols-2
          "
        >

          {/* Left Content */}

          <div>

            <div
              className="
                inline-flex items-center gap-2
                rounded-full border border-teal-200
                bg-teal-100/70 px-4 py-2
                dark:border-teal-800
                dark:bg-teal-950
              "
            >
              <Sparkles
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
                AI Assistant Preview
              </span>

            </div>

            <h2
              id="ai-assistant-title"
              className="section-title mt-6"
            >
              Meet{' '}

              <span
                className="
                  bg-linear-to-r
                  from-teal-700 to-blue-700
                  bg-clip-text text-transparent
                  dark:from-teal-400
                  dark:to-blue-400
                "
              >
                CareBot
              </span>

              <span className="mt-2 block">
                Your healthcare guide.
              </span>

            </h2>

            <p className="section-description mt-5">
              Discover how CareBot can help you navigate
              Health Care Plus, explore doctors and understand
              the appointment process.
            </p>

            {/* Feature List */}

            <div className="mt-8 space-y-6">

              {features.map((feature) => {
                const Icon = feature.icon

                return (
                  <div
                    key={feature.id}
                    className="group flex items-start gap-4"
                  >

                    <div
                      className="
                        flex size-12 shrink-0
                        items-center justify-center
                        rounded-2xl bg-accent
                        text-primary transition-all
                        duration-300
                        group-hover:bg-primary
                        group-hover:text-primary-foreground
                      "
                    >
                      <Icon
                        size={23}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    <div>

                      <h3 className="text-base font-bold">
                        {feature.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {feature.description}
                      </p>

                    </div>

                  </div>
                )
              })}

            </div>

            {/* Action Button */}

            <Button
              type="button"
              size="lg"
              onClick={onOpenChat}
              className="
                group mt-9 gap-3
                shadow-lg shadow-teal-700/20
              "
            >
              <MessageCircle aria-hidden="true" />

              Try CareBot

              <ArrowRight
                aria-hidden="true"
                className="
                  transition-transform
                  motion-safe:group-hover:translate-x-1
                "
              />
            </Button>

            <p className="mt-4 text-xs leading-5 text-muted-foreground">
              Interactive preview with predefined responses.
              Not intended for medical advice or emergencies.
            </p>

          </div>

          {/* Right Side Chat Preview */}

          <div className="relative mx-auto w-full max-w-md">

            <div
              aria-hidden="true"
              className="
                absolute inset-3 rotate-3
                rounded-3xl bg-linear-to-br
                from-teal-300/40 to-blue-300/40
                dark:from-teal-800/40
                dark:to-blue-800/40
              "
            />

            <div
              className="
                relative overflow-hidden
                rounded-3xl border border-border
                bg-card shadow-floating
              "
            >

              {/* Chat Header */}

              <div
                className="
                  flex items-center gap-4
                  bg-linear-to-r
                  from-teal-700 to-teal-600
                  p-6 text-white
                "
              >

                <div className="flex size-13 items-center justify-center rounded-2xl bg-white/20">
                  <Bot size={29} />
                </div>

                <div>

                  <h3 className="text-lg font-bold">
                    CareBot
                  </h3>

                  <p className="mt-1 text-xs text-teal-50">
                    Healthcare Assistant · Preview
                  </p>

                </div>
              </div>

              {/* Sample Conversation */}

              <div className="space-y-6 p-6">

                <div className="flex items-start gap-3">

                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <Bot size={20} />
                  </div>

                  <div className="rounded-2xl rounded-tl-sm bg-muted p-4 text-sm leading-6">
                    Hello! How can I help you explore
                    Health Care Plus today?
                  </div>

                </div>

                <div className="flex items-start justify-end gap-3">

                  <div className="rounded-2xl rounded-tr-sm bg-teal-700 p-4 text-sm leading-6 text-white">
                    How can I find a cardiologist?
                  </div>

                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted">
                    <UserRound size={19} />
                  </div>

                </div>

                <div className="flex items-start gap-3">

                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <Bot size={20} />
                  </div>

                  <div className="rounded-2xl rounded-tl-sm bg-muted p-4 text-sm leading-6">
                    Open Find Your Doctor, select Cardiology
                    from the specialty dropdown and click Search.
                  </div>

                </div>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={onOpenChat}
                >
                  Open Chat Preview
                  <ArrowRight aria-hidden="true" />
                </Button>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}