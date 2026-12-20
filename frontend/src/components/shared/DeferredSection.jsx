import {
  Suspense,
  useEffect,
  useRef,
  useState,
} from 'react'

export default function DeferredSection({
  children,
  sectionId,
  desktopHeight = 800,
  mobileHeight = 1000,
  rootMargin = '800px 0px',
}) {
  const placeholderRef = useRef(null)

  const [shouldRender, setShouldRender] = useState(() => {
    if (typeof window === 'undefined') {
      return true
    }

    return (
      !('IntersectionObserver' in window) ||
      window.location.hash === `#${sectionId}`
    )
  })

  useEffect(() => {
    if (shouldRender) return

    const element = placeholderRef.current

    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]

        if (entry.isIntersecting) {
          setShouldRender(true)
          observer.disconnect()
        }
      },
      {
        root: null,
        rootMargin,
        threshold: 0,
      }
    )

    observer.observe(element)

    function handleHashChange() {
      if (window.location.hash === `#${sectionId}`) {
        setShouldRender(true)
      }
    }

    window.addEventListener(
      'hashchange',
      handleHashChange
    )

    return () => {
      observer.disconnect()

      window.removeEventListener(
        'hashchange',
        handleHashChange
      )
    }
  }, [shouldRender, rootMargin, sectionId])

  const placeholder = (
    <section
      ref={placeholderRef}
      id={sectionId}
      aria-busy="true"
      aria-label="Loading section"
      className="
        flex items-center justify-center
        min-h-(--mobile-height)
        lg:min-h-(--desktop-height)
      "
      style={{
        '--mobile-height': `${mobileHeight}px`,
        '--desktop-height': `${desktopHeight}px`,
      }}
    >
      <button
        type="button"
        onClick={() => setShouldRender(true)}
        className="
          rounded-xl border border-border
          bg-card px-5 py-3 text-sm
          font-medium text-foreground
          hover:border-primary
        "
      >
        {shouldRender ? 'Loading...' : 'Load section'}
      </button>
    </section>
  )

  if (!shouldRender) {
    return placeholder
  }

  return (
    <Suspense fallback={placeholder}>
      {children}
    </Suspense>
  )
}