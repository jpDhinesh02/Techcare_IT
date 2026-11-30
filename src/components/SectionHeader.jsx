export default function SectionHeader({ eyebrow, title, text, align = 'left', light = false }) {
  return (
    <div className={`section-header ${align === 'center' ? 'center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={light ? 'light' : ''}>{title}</h2>
      {text && <p className={`section-text ${light ? 'light-muted' : ''}`}>{text}</p>}
    </div>
  )
}
