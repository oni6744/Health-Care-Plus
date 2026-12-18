import { Link } from 'react-router'
import { ArrowLeft, HeartPulse } from 'lucide-react'
import { Button } from '@/components/ui/button'

function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 py-16">

      {/* Decorative background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-teal-400/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 size-96 rounded-full bg-blue-400/10 blur-3xl"
      />

      {/* Error content */}

      <div className="relative mx-auto w-full max-w-lg animate-fade-up text-center">

        <div className="mx-auto mb-8 flex size-20 items-center justify-center rounded-3xl border border-teal-200 bg-teal-50 dark:border-teal-800 dark:bg-teal-950">

          <HeartPulse
            size={40}
            strokeWidth={1.8}
            className="text-primary"
            aria-hidden="true"
          />

        </div>

        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Health Care Plus
        </p>

        <p
          aria-hidden="true"
          className="mt-4 bg-linear-to-r from-teal-600 to-blue-600 bg-clip-text text-8xl font-extrabold tracking-tighter text-transparent sm:text-9xl dark:from-teal-400 dark:to-blue-400"
        >
          404
        </p>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>

        <p className="mx-auto mt-4 max-w-md leading-7 text-muted-foreground">
          The page you are looking for may have been moved,
          removed or entered incorrectly.
        </p>

        <div className="mt-9 flex justify-center">

          <Button
            asChild
            size="lg"
            className="group shadow-lg shadow-teal-700/15"
          >
            <Link to="/">

              <ArrowLeft
                aria-hidden="true"
                className="transition-transform duration-300 motion-safe:group-hover:-translate-x-1"
              />

              Back to Homepage

            </Link>
          </Button>

        </div>

        <p className="mt-12 text-sm text-muted-foreground">
          Your health, our priority.
        </p>

      </div>

    </main>
  )
}

export default NotFound