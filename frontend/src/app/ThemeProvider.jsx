import {
  useEffect,
  useLayoutEffect,
  useState,
} from 'react'

import { ThemeContext } from '@/context/ThemeContext'

const STORAGE_KEY = 'hcp-theme'

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY)

    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }
  } catch {
    // Browser storage may be unavailable.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  const darkMode = theme === 'dark'

  useLayoutEffect(() => {
    const root = document.documentElement

    // Temporarily disable transitions during theme switching.
    root.classList.add('theme-switching')

    // Apply the selected theme.
    root.classList.toggle('dark', darkMode)

    root.style.colorScheme = theme

    // Restore transitions after the new theme is rendered.
    let secondFrame

    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        root.classList.remove('theme-switching')
      })
    })

    return () => {
      cancelAnimationFrame(firstFrame)

      if (secondFrame !== undefined) {
        cancelAnimationFrame(secondFrame)
      }

      root.classList.remove('theme-switching')
    }
  }, [theme, darkMode])

  useEffect(() => {
    function handleStorageChange(event) {
      if (
        event.key === STORAGE_KEY ||
        event.key === null
      ) {
        setTheme(getInitialTheme())
      }
    }

    window.addEventListener('storage', handleStorageChange)

    return () => {
      window.removeEventListener(
        'storage',
        handleStorageChange
      )
    }
  }, [])

  function changeTheme(newTheme) {
    if (newTheme !== 'light' && newTheme !== 'dark') {
      return
    }

    setTheme(newTheme)

    try {
      localStorage.setItem(STORAGE_KEY, newTheme)
    } catch {
      // Theme switching works without persistence.
    }
  }

  function toggleTheme() {
    changeTheme(darkMode ? 'light' : 'dark')
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        darkMode,
        changeTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}