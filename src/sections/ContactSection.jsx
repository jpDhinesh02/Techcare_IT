import { MapPin, Mail, Phone, Clock3 } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import SectionHeader from '../components/SectionHeader'
import { businessConfig } from '../config/businessConfig'

export default function ContactSection() {
  return <section className="section contact-section"><div className="container"><div className="contact-layout"><div className="contact-info"><SectionHeader eyebrow="Contact us" title="Let’s solve your IT requirement." text="Share your issue or project details and our team will help you decide the right next step." /><div className="contact-details"><div><span><MapPin /></span><div><strong>Visit or find us</strong><p>{businessConfig.address}</p></div></div>{businessConfig.phones.primary && <div><span><Phone /></span><div><strong>Phone</strong><a href={`tel:${businessConfig.phones.primary}`}>{businessConfig.phones.primary}</a></div></div>}<div><span><Mail /></span><div><strong>Email</strong><a href={`mailto:${businessConfig.email}`}>{businessConfig.email}</a></div></div><div><span><Clock3 /></span><div><strong>Working hours</strong><p>{businessConfig.workingHours}</p></div></div></div><a className="map-link" href={businessConfig.mapsUrl} target="_blank" rel="noreferrer"><MapPin size={17} /> Get Directions</a></div><ContactForm /></div></div></section>
}
