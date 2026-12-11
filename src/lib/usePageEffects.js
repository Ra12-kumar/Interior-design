import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { getMeta } from '../seo/meta.js'

/** Per-navigation behaviour: document metadata, scroll position and scroll reveals. */
export function usePageEffects() {
  const { pathname, hash, key } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    const { title, description } = getMeta(pathname)
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.href = new URL(pathname, canonical.href).href
  }, [pathname])

  useEffect(() => {
    const changedPage = previousPath.current !== pathname
    previousPath.current = pathname
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else if (changedPage) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.dataset.reveal = 'shown'
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    // Only hide what is still below the fold, so nothing visible ever flickers.
    document.querySelectorAll('[data-reveal]').forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) return
      element.dataset.reveal = 'pending'
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [pathname])
}
