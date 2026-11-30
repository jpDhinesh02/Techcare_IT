import { useState } from 'react'
import { ArrowUpRight, ChevronUp } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ServiceCard({ service, index = 0 }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = service.icon
  return (
    <motion.article className={`service-card ${expanded ? 'service-card-expanded' : ''}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}>
      <div className="service-icon"><Icon size={24} strokeWidth={1.8} aria-hidden="true" /></div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      {expanded && <ul className="service-details">{service.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}
      <button className="card-link" type="button" onClick={() => setExpanded(value => !value)} aria-expanded={expanded} aria-label={`${expanded ? 'Hide' : 'Show'} details for ${service.title}`}>{expanded ? 'Hide details' : 'Learn more'} {expanded ? <ChevronUp size={16} /> : <ArrowUpRight size={16} />}</button>
    </motion.article>
  )
}
