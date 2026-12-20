'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Segmented from './Segmented'
import SectionHeader from './SectionHeader'
import { ArrowRightIcon, ChatIcon, CheckIcon, CpuIcon, TruckIcon, WrenchIcon } from './icons'
import { SELECT_SERVICE_EVENT, prefillContact, trackSheen } from '@/lib/ui'

const services = [
  {
    id: 'custom-pcs',
    title: 'Custom PCs',
    description: 'High-performance custom computers built to your exact specifications and budget.',
    features: ['Gaming rigs', 'Workstations', 'Content creation PCs', 'Budget-friendly builds'],
    price: 'Starting at $800',
    darkImage: '/images/services/CustomPCServiceCardpic1.jpg',
    lightImage: '/images/services/CustomPCServiceCardpic2.jpg',
  },
  {
    id: 'setups',
    title: 'Setups',
    description: 'Complete desk setups with monitors, peripherals and cable management for the perfect workspace.',
    features: ['Monitor configuration', 'Cable management', 'Ergonomic setup', 'RGB lighting'],
    price: 'Starting at $300',
    darkImage: '/images/services/Set up ServiceCardpic2.jpg',
    lightImage: '/images/services/SetipServiceCardpic1.jpg',
  },
  {
    id: 'sim-rigs',
    title: 'Sim Rigs',
    description: 'Racing and flight simulation setups with high-end components and realistic controls.',
    features: ['Racing wheels', 'Flight sticks', 'VR integration', 'Motion platforms'],
    price: 'Starting at $1,500',
    darkImage: '/images/services/SimRigServiceCardpic2.jpg',
    lightImage: '/images/services/SimRigServiceCardpic1.jpg',
  },
  {
    id: 'repair',
    title: 'Repair & Upgrade',
    description: 'Diagnostics, repairs and component upgrades for the system you already own.',
    features: ['Diagnostic services', 'Hardware repairs', 'Performance upgrades', 'Data recovery'],
    price: 'Starting at $50',
    darkImage: '/images/services/repairServiceCardpic1.jpg',
    lightImage: '/images/services/RepairServiceCardpic2.jpg',
  },
] as const

type ServiceId = (typeof services)[number]['id']

const process = [
  { step: '01', title: 'Consultation', description: 'We talk through what you need and what you want to spend.', icon: ChatIcon },
  { step: '02', title: 'Design', description: 'Custom configuration and hand-picked components.', icon: CpuIcon },
  { step: '03', title: 'Assembly', description: 'Built, cable-managed and stress tested before it leaves.', icon: WrenchIcon },
  { step: '04', title: 'Delivery', description: 'Set up at your desk, with support after the fact.', icon: TruckIcon },
]

export default function Services() {
  const [activeId, setActiveId] = useState<ServiceId>('custom-pcs')
  const active = services.find((s) => s.id === activeId) ?? services[0]

  // Footer links can open a specific service tab
  useEffect(() => {
    const onSelect = (e: Event) => {
      const title = (e as CustomEvent<string>).detail
      const match = services.find((s) => s.title.toLowerCase() === title.toLowerCase())
      if (match) setActiveId(match.id)
    }
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect)
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect)
  }, [])

  return (
    <section id="services" className="relative px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Services"
          title="Everything from the first part to the final cable."
          lead="From gaming rigs to professional workstations, we build setups that go past what you expected."
        />

        <div className="mt-12 flex justify-center">
          <Segmented
            className="reveal"
            label="Services"
            items={services.map((s) => ({ id: s.id, label: s.title, shortLabel: s.id === 'repair' ? 'Repairs' : undefined }))}
            value={activeId}
            onChange={setActiveId}
          />
        </div>

        <article
          key={active.id}
          role="tabpanel"
          aria-label={active.title}
          onPointerMove={trackSheen}
          className="glass liquid-panel glass-card glass-sheen reveal mt-8 grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-12 lg:p-10"
        >
          <div className="sheet-in order-2 lg:order-1">
            <h3 className="large-title">{active.title}</h3>
            <p className="lead mt-4">{active.description}</p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {active.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-[1.02rem] text-label">
                  <span className="card-icon !h-7 !w-7 !rounded-full">
                    <CheckIcon size={15} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div>
                <p className="text-sm text-label-3">Pricing</p>
                <p className="title-3 text-label">{active.price}</p>
              </div>
              <button
                type="button"
                className="btn btn-tint press"
                onClick={() => prefillContact({ service: active.title })}
              >
                Get started
                <ArrowRightIcon size={18} />
              </button>
            </div>
          </div>

          <div className="sheet-in order-1 lg:order-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
              <Image
                src={active.darkImage}
                alt={active.title}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="only-dark object-cover"
              />
              <Image
                src={active.lightImage}
                alt={active.title}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="only-light object-cover"
              />
            </div>
          </div>
        </article>

        {/* Process */}
        <div className="mt-28">
          <SectionHeader eyebrow="How it works" title="Four steps, no guesswork." />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li
                key={p.step}
                onPointerMove={trackSheen}
                className="glass glass-card glass-sheen lift reveal flex flex-col p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="card-icon">
                    <p.icon size={22} />
                  </span>
                  <span className="text-[2rem] font-bold tracking-[-0.04em] text-label-3">{p.step}</span>
                </div>
                <h4 className="title-3 mt-6 text-label">{p.title}</h4>
                <p className="mt-2 text-label-2">{p.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
