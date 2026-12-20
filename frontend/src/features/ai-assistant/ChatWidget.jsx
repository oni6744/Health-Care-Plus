import { useEffect, useRef, useState } from 'react'

import { Dialog } from 'radix-ui'

import {
  Bot,
  X,
  Trash2,
  Sparkles,
  MessageCircle,
  UserRound,
  ShieldCheck,
} from 'lucide-react'

const questions = [
  {
    id: 1,
    question: 'How do I find a doctor?',
    answer:
      'Use the Find Your Doctor section on the homepage. You can search by doctor name, specialty, location or date.',
  },
  {
    id: 2,
    question: 'How do I book an appointment?',
    answer:
      'You can currently explore doctor profiles and sample schedules. Online appointment booking is still under development.',
  },
  {
    id: 3,
    question: 'Can I browse without logging in?',
    answer:
      'Yes. You can explore doctors, departments and consultation information without signing in.',
  },
  {
    id: 4,
    question: 'How do I enable Dark Mode?',
    answer:
      'Click the moon icon in the navigation bar. Your selected theme will be remembered on this browser.',
  },
  {
    id: 5,
    question: 'Can CareBot diagnose illnesses?',
    answer:
      'No. CareBot cannot diagnose illnesses, prescribe medicines or replace a qualified healthcare professional.',
  },
]

const welcomeMessage = {
  id: 0,
  sender: 'bot',
  text:
    'Hello! I am CareBot. Select a question below to explore Health Care Plus.',
}

export default function ChatWidget({
  open,
  onOpenChange,
}) {
  const [messages, setMessages] = useState([welcomeMessage])

  const [isTyping, setIsTyping] = useState(false)

  const messagesRef = useRef(null)
  const timerRef = useRef(null)
  const nextId = useRef(1)

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop =
        messagesRef.current.scrollHeight
    }
  }, [messages, isTyping, open])

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current)
    }
  }, [])

  function handleQuestion(item) {
    if (isTyping) return

    const userMessage = {
      id: nextId.current++,
      sender: 'user',
      text: item.question,
    }

    setMessages((previous) => [
      ...previous,
      userMessage,
    ])

    setIsTyping(true)

    timerRef.current = setTimeout(() => {
      const botMessage = {
        id: nextId.current++,
        sender: 'bot',
        text: item.answer,
      }

      setMessages((previous) => [
        ...previous,
        botMessage,
      ])

      setIsTyping(false)
    }, 750)
  }

  function clearChat() {
    clearTimeout(timerRef.current)
    setMessages([welcomeMessage])
    setIsTyping(false)
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={onOpenChange}
    >

      {/* Floating Chat Button */}

      <Dialog.Trigger asChild>

        <button
          type="button"
          aria-label="Open CareBot assistant"
          className="
            group fixed bottom-5 right-5 z-50
            flex size-15 items-center justify-center
            rounded-full
            bg-linear-to-br from-teal-600 to-teal-800
            text-white
            shadow-xl shadow-teal-700/30
            transition-transform duration-300
            motion-safe:hover:scale-110
            sm:bottom-7 sm:right-7
          "
        >

          <MessageCircle
            size={28}
            strokeWidth={2}
            aria-hidden="true"
          />

          <span
            aria-hidden="true"
            className="
              absolute -right-1 -top-1
              flex size-6 items-center
              justify-center rounded-full
              border-2 border-card
              bg-blue-600
            "
          >
            <Sparkles size={12} />
          </span>

        </button>

      </Dialog.Trigger>

      <Dialog.Portal>

        <Dialog.Overlay
          className="
            fixed inset-0 z-60
            bg-slate-950/25
            backdrop-blur-[2px]
          "
        />

        <Dialog.Content
          className="
            fixed inset-x-3 bottom-3 z-70
            flex h-[min(660px,90dvh)]
            flex-col overflow-hidden
            rounded-3xl border border-border
            bg-card text-card-foreground
            shadow-floating
            sm:inset-x-auto sm:bottom-7
            sm:right-7 sm:w-100
          "
        >

          {/* Chat Header */}

          <div
            className="
              flex shrink-0 items-center
              justify-between gap-3
              bg-linear-to-r
              from-teal-700 to-teal-600
              p-5 text-white
            "
          >

            <div className="flex items-center gap-3">

              <div className="flex size-11 items-center justify-center rounded-2xl bg-white/20">
                <Bot size={25} />
              </div>

              <div>

                <Dialog.Title className="text-lg font-bold">
                  CareBot
                </Dialog.Title>

                <Dialog.Description className="text-xs text-teal-50">
                  Interactive preview
                </Dialog.Description>

              </div>

            </div>

            <div className="flex items-center gap-1">

              <button
                type="button"
                onClick={clearChat}
                aria-label="Clear conversation"
                title="Clear chat"
                className="
                  flex size-10 items-center
                  justify-center rounded-xl
                  transition-colors hover:bg-white/20
                "
              >
                <Trash2 size={18} />
              </button>

              <Dialog.Close
                aria-label="Close CareBot"
                className="
                  flex size-10 items-center
                  justify-center rounded-xl
                  transition-colors hover:bg-white/20
                "
              >
                <X size={22} />
              </Dialog.Close>

            </div>

          </div>

          {/* Conversation */}

          <div
            ref={messagesRef}
            role="log"
            aria-live="polite"
            aria-label="CareBot conversation"
            className="
              min-h-0 flex-1
              space-y-5 overflow-y-auto
              bg-background p-4
            "
          >

            {messages.map((message) => (

              <div
                key={message.id}
                className={`
                  flex items-start gap-2
                  motion-safe:animate-fade-in
                  ${
                    message.sender === 'user'
                      ? 'justify-end'
                      : 'justify-start'
                  }
                `}
              >

                {message.sender === 'bot' && (
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <Bot size={18} />
                  </div>
                )}

                <div
                  className={`
                    max-w-[80%]
                    rounded-2xl px-4 py-3
                    text-sm leading-6
                    ${
                      message.sender === 'user'
                        ? 'rounded-tr-sm bg-teal-700 text-white'
                        : 'rounded-tl-sm border border-border bg-card text-card-foreground'
                    }
                  `}
                >
                  <span className="sr-only">
                    {message.sender === 'user'
                      ? 'You: '
                      : 'CareBot: '}
                  </span>

                  {message.text}
                </div>

                {message.sender === 'user' && (
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-muted">
                    <UserRound size={17} />
                  </div>
                )}

              </div>

            ))}

            {/* Typing Indicator */}

            {isTyping && (

              <div
                role="status"
                className="flex items-center gap-2"
              >

                <div className="flex size-8 items-center justify-center rounded-xl bg-accent text-primary">
                  <Bot size={18} />
                </div>

                <div className="flex gap-1 rounded-2xl bg-card px-5 py-4">

                  <span className="sr-only">
                    Preparing response
                  </span>

                  <span className="size-2 rounded-full bg-primary motion-safe:animate-bounce" />

                  <span
                    className="size-2 rounded-full bg-primary motion-safe:animate-bounce"
                    style={{ animationDelay: '150ms' }}
                  />

                  <span
                    className="size-2 rounded-full bg-primary motion-safe:animate-bounce"
                    style={{ animationDelay: '300ms' }}
                  />

                </div>

              </div>

            )}

          </div>

          {/* Suggested Questions */}

          <div className="max-h-48 shrink-0 overflow-y-auto border-t border-border p-4">

            <p className="mb-3 text-xs font-semibold text-muted-foreground">
              Suggested questions
            </p>

            <div className="flex flex-wrap gap-2">

              {questions.map((item) => (

                <button
                  key={item.id}
                  type="button"
                  disabled={isTyping}
                  onClick={() => handleQuestion(item)}
                  className="
                    rounded-xl border border-border
                    bg-background px-3 py-2
                    text-left text-xs font-medium
                    text-foreground
                    transition-colors
                    hover:border-primary
                    hover:bg-accent
                    disabled:opacity-50
                  "
                >
                  {item.question}
                </button>

              ))}

            </div>
          </div>

          {/* Privacy Notice */}

          <div className="flex shrink-0 items-start gap-2 border-t border-border bg-muted/60 px-4 py-3">

            <ShieldCheck
              size={16}
              className="mt-0.5 shrink-0 text-primary"
            />

            <p className="text-[11px] leading-4 text-muted-foreground">
              Demo responses only. Do not share private medical
              information. For emergencies, seek immediate
              professional help.
            </p>

          </div>

        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}