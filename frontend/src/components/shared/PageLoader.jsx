import { HeartPulse } from 'lucide-react'

export default function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="
        flex min-h-screen items-center justify-center
        bg-background px-6 text-foreground
      "
    >
      <div className="flex flex-col items-center text-center">

        {/* Healthcare logo */}

        <div className="relative flex size-24 items-center justify-center">

          <div
            aria-hidden="true"
            className="
              absolute inset-0 rounded-full
              border-4 border-teal-100
              dark:border-teal-950
            "
          />

          <div
            aria-hidden="true"
            className="
              absolute inset-0 rounded-full
              border-4 border-transparent
              border-t-primary
              border-r-primary
              motion-safe:animate-spin
            "
          />

          <div
            className="
              flex size-16 items-center justify-center
              rounded-full bg-teal-50
              dark:bg-teal-950/60
            "
          >
            <HeartPulse
              size={32}
              strokeWidth={2}
              aria-hidden="true"
              className="
                text-teal-700 dark:text-teal-400
                motion-safe:animate-pulse
              "
            />
          </div>

        </div>

        {/* Brand name */}

        <p className="mt-6 text-xl font-extrabold tracking-tight">

          Health Care{' '}

          <span className="text-teal-700 dark:text-teal-400">
            Plus
          </span>

        </p>

        {/* Loading message */}

        <p className="mt-2 text-sm text-muted-foreground">
          Loading your page...
        </p>

      </div>
    </div>
  )
}