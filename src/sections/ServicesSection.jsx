import { services } from '../data/services'
import ServiceCard from '../components/ServiceCard'
import SectionHeader from '../components/SectionHeader'

export default function ServicesSection({ limit }) {
  const visible = limit ? services.slice(0, limit) : services
  return <section className="section"><div className="container"><SectionHeader eyebrow="Our capabilities" title="Complete IT services under one roof" text="Practical support, from individual systems to complete business infrastructure." /><div className="services-grid">{visible.map((service, index) => <ServiceCard key={service.title} service={service} index={index} />)}</div></div></section>
}
