import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE = 'https://suraj-laxman-shanbhag.vercel.app'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = href
}

/**
 * Per-route title, description, canonical and Open Graph tags.
 *
 * Note: social crawlers (LinkedIn, Slack, WhatsApp) do not run JavaScript, so
 * they only ever see the static tags in index.html. These updates serve search
 * engines, which do render the page, and keep the canonical correct per route.
 */
export function usePageMeta(title: string, description: string) {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = title
    const url = `${SITE}${pathname === '/' ? '/' : pathname}`

    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setCanonical(url)
  }, [title, description, pathname])
}
