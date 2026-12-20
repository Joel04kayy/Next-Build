import Image from 'next/image'
import { ArrowRightIcon } from './icons'

const stats = [
  { value: '50+', label: 'Computers built' },
  { value: '5+', label: 'Years building' },
  { value: '100%', label: 'Satisfaction rate' },
]

// Server component: both theme photos render, CSS shows the right one,
// so there's no flash or layout shift when the theme loads.
export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Masked at the bottom so the photo melts into the wallpaper instead of ending on a hard edge */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
        }}
      >
        <Image
          src="/images/hero/DarkLandingPic.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="only-dark object-cover"
        />
        <Image
          src="/images/hero/LightLandingPic.jpg"
          alt=""
          fill
          sizes="100vw"
          className="only-light object-cover"
        />
        {/* Scrim so white text stays readable on any photo */}
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_45%,rgba(28,27,26,0.5),rgba(28,27,26,0.78))]" />
        <div className="hero-fade absolute inset-0" />
      </div>

      <div className="on-photo mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pb-10 pt-32 text-center">
        <span className="chip chip-photo enter">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e08a6a]" />
          Custom PCs, setups and sim rigs in Cambridge, ON
        </span>

        <h1 className="display enter enter-1 mt-7 max-w-4xl text-white [text-shadow:0_2px_30px_rgba(0,0,0,0.35)]">
          Quality. Performance.
          <br />
          <span className="bg-gradient-to-b from-white to-[#f0b49a] bg-clip-text text-transparent">Aesthetic.</span>
        </h1>

        <p className="enter enter-2 mt-6 max-w-2xl text-[clamp(1.05rem,0.98rem+0.4vw,1.25rem)] leading-relaxed text-white/85 [text-shadow:0_1px_14px_rgba(0,0,0,0.55)]">
          Custom PCs, gaming rigs and workstations built to perfection. Expert assembly, premium components and
          performance you can feel.
        </p>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <a href="#contact" className="btn btn-tint press enter enter-3 min-w-[200px]">
            Start your build
            <ArrowRightIcon size={18} />
          </a>
          <a href="#gallery" className="btn liquid on-photo press enter enter-3 min-w-[200px]">
            View our builds
          </a>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-4xl px-5 pb-16">
        <dl className="hero-stats glass liquid-panel glass-card enter enter-4 grid grid-cols-3 overflow-hidden">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col items-center justify-center px-3 py-6 sm:py-8 ${i > 0 ? 'border-l hairline' : ''}`}
            >
              <dt className="order-2 mt-1.5 text-center text-[0.8rem] font-medium text-label-2 sm:text-[0.95rem]">
                {s.label}
              </dt>
              <dd className="order-1 text-[clamp(1.8rem,1.2rem+2.4vw,3rem)] font-bold tracking-[-0.04em] text-label">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
