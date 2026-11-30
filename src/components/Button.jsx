import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Button({ children, to, href, variant = 'primary', external = false, className = '' }) {
  const classes = `button ${variant === 'outline' ? 'button-outline' : ''} ${variant === 'white' ? 'button-white' : ''} ${className}`
  if (to) return <Link className={classes} to={to}>{children}<ArrowRight size={17} aria-hidden="true" /></Link>
  if (href) return <a className={classes} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>{children}<ArrowRight size={17} aria-hidden="true" /></a>
  return <button className={classes} type="button">{children}<ArrowRight size={17} aria-hidden="true" /></button>
}
