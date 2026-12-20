'use client'

import Image from 'next/image'
import SectionHeader from './SectionHeader'
import { BoltIcon, CheckIcon, HandshakeIcon, ShieldIcon, TargetIcon } from './icons'
import { trackSheen } from '@/lib/ui'

const stats = [
  { value: '50+', label: 'Computers built' },
  { value: '5+', label: 'Years experience' },
  { value: '100%', label: 'Satisfaction rate' },
  { value: '24/7', label: 'Support available' },
]

const values = [
  { icon: TargetIcon, title: 'Precision', description: 'Every component is picked with care and every cable has a place.' },
  { icon: BoltIcon, title: 'Performance', description: 'Each build is tuned for speed, thermals and reliability.' },
  { icon: ShieldIcon, title: 'Quality', description: 'Stress tested before delivery so it works on day one.' },
  { icon: HandshakeIcon, title: 'Support', description: 'Ongoing help and maintenance to keep it running right.' },
]

const reasons = [
  'Professional assembly and testing',
  'Premium component selection',
  'Comprehensive warranty coverage',
  'Ongoing technical support',
]

export default function About() {
  return (
    <section id="about" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeader align="left" eyebrow="About" title="Built out of a love for building." />
            <div className="reveal mt-6 space-y-5 text-[1.08rem] leading-[1.7] text-label-2">
              <p>
                Founded in 2023, Next Build started with a genuine passion for technology and building computers. What
                began as a personal project grew into a business after helping friends and peers design their own
                systems, from gaming rigs to professional workstations.
              </p>
              <p>
                Since then we&apos;ve built over 50 high-performance PCs tuned for efficiency, cooling and aesthetics,
                for gamers, creators and professionals alike. Every machine is built with purpose, precision and
                attention to what each client actually needs.
              </p>
              <p>
                From the first consultation through sourcing, assembly, testing and post-build support, the goal is a
                system that performs flawlessly and looks incredible doing it.
              </p>
            </div>
          </div>

          <div onPointerMove={trackSheen} className="glass liquid-panel glass-card glass-sheen reveal p-7 sm:p-10">
            <div className="liquid mx-auto flex h-20 w-20 items-center justify-center rounded-[24px]">
              <Image
                src="/images/logos/Next Build Mini Logo.png"
                alt=""
                width={48}
                height={48}
                className="logo-img object-contain"
              />
            </div>
            <h3 className="title-3 mt-6 text-center text-label">Why Next Build?</h3>
            <ul className="mt-7 grid gap-3">
              {reasons.map((r) => (
                <li key={r} className="flex items-center gap-3 rounded-2xl px-1 text-[1.02rem] text-label">
                  <span className="card-icon !h-8 !w-8 !rounded-full">
                    <CheckIcon size={16} />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              onPointerMove={trackSheen}
              className="glass glass-card glass-sheen lift reveal flex flex-col items-center px-4 py-8 text-center"
            >
              <dt className="order-2 mt-1 text-[0.95rem] font-medium text-label-2">{s.label}</dt>
              <dd className="gradient-ink order-1 text-[clamp(2.2rem,1.6rem+2vw,3.2rem)] font-bold tracking-[-0.04em]">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-28">
          <SectionHeader eyebrow="What we care about" title="Our values." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li
                key={v.title}
                onPointerMove={trackSheen}
                className="glass glass-card glass-sheen lift reveal p-6"
              >
                <span className="card-icon">
                  <v.icon size={22} />
                </span>
                <h4 className="title-3 mt-6 text-label">{v.title}</h4>
                <p className="mt-2 text-label-2">{v.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
