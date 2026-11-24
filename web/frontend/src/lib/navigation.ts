import { useEffect, useState } from 'react'

const NAV_EVENT = 'explica:navigate'

export function navigate(to: string, options?: { replace?: boolean }) {
  const current = `${window.location.pathname}${window.location.search}`
  if (to === current) return

  if (options?.replace) {
    window.history.replaceState({}, '', to)
  } else {
    window.history.pushState({}, '', to)
  }

  window.dispatchEvent(new Event(NAV_EVENT))
}

export function usePathname() {
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const sync = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', sync)
    window.addEventListener(NAV_EVENT, sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener(NAV_EVENT, sync)
    }
  }, [])

  return pathname
}
