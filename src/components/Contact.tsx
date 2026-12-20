'use client'

import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'
import SectionHeader from './SectionHeader'
import { ArrowRightIcon, CheckIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from './icons'
import { PREFILL_CONTACT_EVENT, type PrefillDetail, contact } from '@/lib/ui'

const emptyForm = { name: '', email: '', phone: '', service: '', budget: '', message: '' }

const serviceOptions = ['Custom PCs', 'Setups', 'Sim Rigs', 'Repair & Upgrade', 'Not sure yet']
const budgetOptions = ['Under $1,000', '$1,000 to $2,000', '$2,000 to $3,000', '$3,000 to $5,000', 'Over $5,000']

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<Status>('idle')

  // Other sections (service cards, build sheet) can prefill the form
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const { service, message } = (e as CustomEvent<PrefillDetail>).detail ?? {}
      setStatus('idle')
      setForm((f) => ({
        ...f,
        service: service && serviceOptions.includes(service) ? service : f.service,
        message: message && !f.message ? message : f.message,
      }))
    }
    window.addEventListener(PREFILL_CONTACT_EVENT, onPrefill)
    return () => window.removeEventListener(PREFILL_CONTACT_EVENT, onPrefill)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '')
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
        {
          to_email: contact.email,
          from_name: form.name,
          from_email: form.email,
          phone: form.phone || 'Not provided',
          service: form.service || 'Not specified',
          budget: form.budget || 'Not specified',
          message: form.message,
          subject: 'NextBuild - New Contact Form Submission',
        }
      )
      setStatus('sent')
      setForm(emptyForm)
    } catch (error) {
      console.error('Error sending message:', error)
      setStatus('error')
    }
  }

  const info = [
    { icon: MailIcon, title: 'Email', detail: contact.email, href: `mailto:${contact.email}` },
    { icon: PhoneIcon, title: 'Phone', detail: contact.phone, href: contact.phoneHref },
    { icon: PinIcon, title: 'Workshop', detail: contact.location },
    { icon: ClockIcon, title: 'Hours', detail: contact.hours, note: 'Weekend appointments available' },
  ]

  return (
    <section id="contact" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build yours."
          lead="Tell us what you're after and we'll come back with a free consultation and quote."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="glass liquid-panel glass-card reveal p-6 sm:p-9">
            {status === 'sent' ? (
              <div className="sheet-in flex min-h-[440px] flex-col items-center justify-center text-center">
                <span className="card-icon !h-16 !w-16 !rounded-full">
                  <CheckIcon size={30} />
                </span>
                <h3 className="title-3 mt-6 text-label">Message sent</h3>
                <p className="lead mt-2 max-w-sm">Thanks for reaching out. Expect a reply within 24 hours.</p>
                <button type="button" className="btn liquid btn-glass press mt-8" onClick={() => setStatus('idle')}>
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="field-label">Full name *</span>
                    <input name="name" required autoComplete="name" value={form.name} onChange={handleChange} className="field" placeholder="Your name" />
                  </label>
                  <label className="block">
                    <span className="field-label">Email *</span>
                    <input type="email" name="email" required autoComplete="email" value={form.email} onChange={handleChange} className="field" placeholder="you@email.com" />
                  </label>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="field-label">Phone</span>
                    <input type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={handleChange} className="field" placeholder="(555) 123-4567" />
                  </label>
                  <label className="block">
                    <span className="field-label">Service</span>
                    <select name="service" value={form.service} onChange={handleChange} className="field">
                      <option value="">Select a service</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="block">
                  <span className="field-label">Budget</span>
                  <select name="budget" value={form.budget} onChange={handleChange} className="field">
                    <option value="">Select a budget range</option>
                    {budgetOptions.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="field-label">Message *</span>
                  <textarea name="message" required rows={5} value={form.message} onChange={handleChange} className="field" placeholder="What will you use it for? Any parts or looks in mind?" />
                </label>

                {status === 'error' && (
                  <p role="alert" className="text-center text-[0.95rem] font-medium text-[#ff6b6b]">
                    That didn&apos;t send. Try again, or email {contact.email} directly.
                  </p>
                )}

                <button type="submit" disabled={status === 'sending'} className="btn btn-tint press mt-1 w-full !min-h-[52px]">
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                  {status !== 'sending' && <ArrowRightIcon size={18} />}
                </button>
              </form>
            )}
          </div>

          <div className="grid content-start gap-4">
            {info.map((item) => {
              const body = (
                <>
                  <span className="card-icon">
                    <item.icon size={22} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.82rem] font-semibold uppercase tracking-[0.06em] text-label-3">{item.title}</p>
                    <p className="mt-0.5 truncate text-[1.05rem] font-semibold text-label">{item.detail}</p>
                    {item.note && <p className="text-[0.9rem] text-label-2">{item.note}</p>}
                  </div>
                </>
              )
              return item.href ? (
                <a key={item.title} href={item.href} className="glass glass-card lift reveal flex items-center gap-4 p-5">
                  {body}
                </a>
              ) : (
                <div key={item.title} className="glass glass-card lift reveal flex items-center gap-4 p-5">
                  {body}
                </div>
              )
            })}

            <div className="glass glass-card reveal overflow-hidden p-1.5">
              <iframe
                src="https://www.google.com/maps?q=Cambridge,+Ontario,+Canada&z=12&output=embed"
                className="block h-64 w-full rounded-[22px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map of Cambridge, Ontario"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
