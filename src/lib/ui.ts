// Shared helpers for the glass UI.

// Moves the soft highlight on .glass-sheen cards to follow the cursor.
export function trackSheen(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  el.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Cross-component messages. The footer uses these to open a service tab,
// and the gallery uses them to prefill the contact form.
export const SELECT_SERVICE_EVENT = 'nextbuild:select-service'
export const PREFILL_CONTACT_EVENT = 'nextbuild:prefill-contact'

export type PrefillDetail = { service?: string; message?: string }

export function selectService(title: string) {
  scrollToId('services')
  window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: title }))
}

export function prefillContact(detail: PrefillDetail) {
  window.dispatchEvent(new CustomEvent<PrefillDetail>(PREFILL_CONTACT_EVENT, { detail }))
  scrollToId('contact')
}

export const contact = {
  email: 'joel04kayy@gmail.com',
  phone: '+1 (226) 972-9634',
  phoneHref: 'tel:+12269729634',
  location: 'Cambridge, ON, Canada',
  hours: 'Mon to Fri, 9 AM to 6 PM',
}
