import { useEffect, useLayoutEffect, useState } from 'react'
import { ThemeContext } from '@/context/ThemeContext'

const STORAGE_KEY = 'hcp-theme'

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY)

    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }
  } catch {
    // The browser may restrict local storage.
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

    root.classList.toggle('dark', darkMode)
    root.style.colorScheme = theme
  }, [theme, darkMode])

  useEffect(() => {
    function handleStorageChange(event) {
      if (event.key === STORAGE_KEY || event.key === null) {
        setTheme(getInitialTheme())
      }
    }

    window.addEventListener('storage', handleStorageChange)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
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
      // Theme switching still works without persistence.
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