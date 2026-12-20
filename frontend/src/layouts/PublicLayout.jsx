import { useRef, useState } from 'react'
import { Outlet } from 'react-router'

import {
  MessageCircle,
  Sparkles,
  LoaderCircle,
} from 'lucide-react'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function PublicLayout() {
  const [chatOpen, setChatOpen] = useState(false)

  const [chatModule, setChatModule] = useState(null)

  const [chatLoading, setChatLoading] = useState(false)

  const [chatError, setChatError] = useState(false)

  const loadingRef = useRef(false)

  const ChatWidget = chatModule?.default

  // Load CareBot when requested

  async function openChat() {
    if (ChatWidget) {
      setChatOpen(true)
      return
    }

    if (loadingRef.current) return

    loadingRef.current = true

    setChatLoading(true)
    setChatError(false)

    try {
      const module = await import(
        '@/features/ai-assistant/ChatWidget'
      )

      setChatModule(module)
      setChatOpen(true)
    } catch (error) {
      console.error('Unable to load CareBot:', error)

      setChatError(true)
    } finally {
      loadingRef.current = false
      setChatLoading(false)
    }
  }

  return (
    <div
      className="
        flex min-h-screen flex-col
        bg-background text-foreground
        transition-colors duration-300
      "
    >

      {/* Shared Navbar */}

      <Navbar onOpenChat={openChat} />

      {/* Current Public Page */}

      <div className="flex-1">
        <Outlet context={{ openChat }} />
      </div>

      {/* Shared Footer */}

      <Footer onOpenChat={openChat} />

      {/* Lightweight floating button before first use */}

      {!ChatWidget && (

        <button
          type="button"
          onClick={openChat}
          disabled={chatLoading}
          aria-busy={chatLoading}
          aria-haspopup="dialog"
          aria-label={
            chatLoading
              ? 'Loading CareBot assistant'
              : 'Open CareBot assistant'
          }
          className="
            group fixed bottom-5 right-5 z-50
            flex size-15 items-center justify-center
            rounded-full
            bg-linear-to-br from-teal-600 to-teal-800
            text-white
            shadow-xl shadow-teal-700/30
            transition-transform duration-300
            motion-safe:hover:scale-110
            disabled:cursor-wait
            sm:bottom-7 sm:right-7
          "
        >

          {chatLoading ? (

            <LoaderCircle
              size={28}
              strokeWidth={2}
              aria-hidden="true"
              className="motion-safe:animate-spin"
            />

          ) : (

            <MessageCircle
              size={28}
              strokeWidth={2}
              aria-hidden="true"
            />

          )}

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

      )}

      {/* Accessible loading announcement */}

      {chatLoading && (
        <span role="status" className="sr-only">
          Loading CareBot assistant...
        </span>
      )}

      {/* Loading error and retry */}

      {chatError && !ChatWidget && (

        <div
          role="alert"
          className="
            fixed bottom-24 right-5 z-50
            w-72 max-w-[calc(100vw-2.5rem)]
            rounded-2xl border border-border
            bg-card p-4 text-card-foreground
            shadow-xl
          "
        >

          <p className="text-sm font-semibold">
            Unable to load CareBot
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Check your internet connection and try again.
          </p>

          <button
            type="button"
            onClick={openChat}
            className="
              mt-3 rounded-lg
              bg-teal-700 px-4 py-2
              text-sm font-medium text-white
              hover:bg-teal-800
            "
          >
            Try again
          </button>

        </div>

      )}

      {/* Full CareBot after first activation */}

      {ChatWidget && (

        <ChatWidget
          open={chatOpen}
          onOpenChange={setChatOpen}
        />

      )}

    </div>
  )
}