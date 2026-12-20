'use client'

import Logo from './Logo'
import { contact, selectService } from '@/lib/ui'

const serviceLinks = ['Custom PCs', 'Setups', 'Sim Rigs', 'Repair & Upgrade']

const companyLinks = [
  { name: 'Our builds', href: '#gallery' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

const linkClass = 'text-label-2 transition-colors duration-300 hover:text-[color:var(--label)]'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative px-5 pb-8 pt-10">
      <div className="glass glass-card mx-auto max-w-6xl px-6 py-10 sm:px-10 sm:py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#home" className="inline-flex" aria-label="Next Build, back to top">
              <Logo height={52} />
            </a>
            <p className="mt-5 max-w-xs text-label-2">
              Custom PCs, setups and sim rigs, built and supported in Cambridge, Ontario.
            </p>
          </div>

          <nav aria-label="Services">
            <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-label-3">Services</h3>
            <ul className="mt-4 grid gap-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <button type="button" onClick={() => selectService(s)} className={`${linkClass} text-left`}>
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-label-3">Company</h3>
            <ul className="mt-4 grid gap-2.5">
              {companyLinks.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className={linkClass}>
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-label-3">Get in touch</h3>
            <ul className="mt-4 grid gap-2.5">
              <li>
                <a href={`mailto:${contact.email}`} className={linkClass}>
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className={linkClass}>
                  {contact.phone}
                </a>
              </li>
              <li className="text-label-2">{contact.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t hairline pt-6 text-[0.9rem] text-label-3 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Next Build. All rights reserved.</p>
          <a href="#home" className={linkClass}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
