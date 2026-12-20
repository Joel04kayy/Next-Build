import Image from 'next/image'

interface LogoProps {
  className?: string
  height?: number
  priority?: boolean
}

// The PNG is black artwork; CSS (.logo-img) turns it white in dark mode.
// Source image is 2:1, so width follows height.
export default function Logo({ className = '', height = 40, priority = false }: LogoProps) {
  return (
    <Image
      src="/images/logos/Next build logo.png"
      alt="Next Build"
      width={height * 2}
      height={height}
      className={`logo-img object-contain ${className}`}
      style={{ height, width: 'auto' }}
      priority={priority}
    />
  )
}
