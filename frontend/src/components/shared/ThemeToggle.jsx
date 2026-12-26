import { Moon, Sun } from 'lucide-react'

import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

export default function ThemeToggle({ className }) {
  const { darkMode, toggleTheme } = useTheme()

  const label = darkMode
    ? 'Switch to light mode'
    : 'Switch to dark mode'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        `
          group relative inline-flex
          size-11 shrink-0
          items-center justify-center
          rounded-2xl
          border border-border
          bg-card text-foreground
          shadow-soft
          hover:border-primary/40
          hover:bg-accent
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-ring
          motion-safe:transition-transform
          motion-safe:duration-200
          motion-safe:hover:scale-105
          motion-safe:active:scale-95
        `,
        className
      )}
    >

      {darkMode ? (

        <Sun
          size={21}
          strokeWidth={2}
          aria-hidden="true"
          className="
            text-amber-400
            motion-safe:transition-transform
            motion-safe:duration-300
            motion-safe:group-hover:rotate-45
          "
        />

      ) : (

        <Moon
          size={21}
          strokeWidth={2}
          aria-hidden="true"
          className="
            text-slate-700
            motion-safe:transition-transform
            motion-safe:duration-300
            motion-safe:group-hover:-rotate-12
          "
        />

      )}

    </button>
  )
}