import { useState } from 'react'
import { profile } from '../content'
import { PageHead } from '../components/bits'
import { usePageMeta } from '../lib/seo'

function Icon({ name }: { name: string }) {
  const common = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true as const }
  if (name === 'GitHub') {
    return (
      <svg {...common}>
        <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.1c-3.2.7-3.88-1.37-3.88-1.37-.53-1.35-1.3-1.71-1.3-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.2.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
      </svg>
    )
  }
  if (name === 'LinkedIn') {
    return (
      <svg {...common}>
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
    )
  }
  return (
    <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3Z" />
    </svg>
  )
}

export default function Contact() {
  const [name, setName] = useState('')
  const [from, setFrom] = useState('')
  const [message, setMessage] = useState('')
  const [opened, setOpened] = useState(false)
  const [copied, setCopied] = useState(false)

  usePageMeta(
    'Contact — Suraj Laxman Shanbhag',
    'Email, GitHub, LinkedIn. Open to opportunities in security engineering, detection and applied machine learning.',
  )

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const subject = encodeURIComponent(`Hello from ${name || 'your website'}`)
    const body = encodeURIComponent(`${message}\n\n— ${name}${from ? ` (${from})` : ''}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setOpened(true)
  }

  async function copyEmail() {
    let ok = false
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email)
        ok = true
      }
    } catch {
      ok = false
    }

    // fallback for browsers or contexts that block the async clipboard
    if (!ok) {
      const field = document.createElement('textarea')
      field.value = profile.email
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      try {
        ok = document.execCommand('copy')
      } catch {
        ok = false
      }
      document.body.removeChild(field)
    }

    setCopied(ok)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <>
      <PageHead
        eyebrow="Contact"
        title={<>I would be glad to hear from you.</>}
        lede="Whether it is a role, a question about the lab, or a problem you are working through, email is the quickest way to reach me."
      />

      <section style={{ paddingBottom: 'clamp(40px, 6vw, 80px)' }}>
        <div className="shell">
          <div className="about-grid">
            <div>
              <div className="mail-card">
                <span className="label">Email</span>
                <a href={`mailto:${profile.email}`} className="mail">
                  {profile.email}
                </a>
                <button type="button" className="copy" onClick={copyEmail} aria-live="polite">
                  {copied ? 'Copied ✓' : 'Copy address'}
                </button>
              </div>

              <form className="form" onSubmit={handleSubmit}>
                <p className="form__intro">
                  Or write it here — the form opens your email app with everything filled in.
                </p>

                <div className="form__row">
                  <div className="field">
                    <label htmlFor="name">Your name</label>
                    <input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      placeholder="So I know who I am replying to"
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="email">Your email</label>
                    <input
                      id="email"
                      type="email"
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      autoComplete="email"
                      placeholder="Where I can reach you"
                      required
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="A role, a question, or something you are working on"
                    required
                  />
                </div>

                <div className="form__actions">
                  <button type="submit" className="btn btn--primary">
                    Open in my email app
                  </button>
                  <span className="form__hint">Nothing is stored on this site.</span>
                </div>

                <p className="note" role="status">
                  {opened
                    ? 'Your email app should have opened with the message ready. If it did not, you can write to the address above directly.'
                    : 'Prefer to write from your own inbox? The address above is the same one.'}
                </p>
              </form>
            </div>

            <div>
              <div className="panel">
                <h3>Elsewhere</h3>
                <ul className="social-list">
                  {profile.socials.map((social) => (
                    <li key={social.href}>
                      <a href={social.href} target="_blank" rel="noreferrer">
                        <span className="social-list__icon">
                          <Icon name={social.name} />
                        </span>
                        <span className="social-list__text">
                          <b>{social.name}</b>
                          <em>{social.handle}</em>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="panel panel--tint" style={{ marginTop: 16 }}>
                <h3>Status</h3>
                <p style={{ margin: 0, fontSize: 14.5 }}>{profile.status}</p>
                <p style={{ margin: '4px 0 0', fontSize: 14.5, color: 'var(--muted)' }}>{profile.location}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
