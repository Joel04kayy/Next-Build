interface SectionHeaderProps {
  eyebrow: string
  title: React.ReactNode
  lead?: string
  align?: 'center' | 'left'
}

export default function SectionHeader({ eyebrow, title, lead, align = 'center' }: SectionHeaderProps) {
  const centered = align === 'center'
  return (
    <div className={`reveal ${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="large-title mt-3">{title}</h2>
      {lead && <p className="lead mt-4">{lead}</p>}
    </div>
  )
}
