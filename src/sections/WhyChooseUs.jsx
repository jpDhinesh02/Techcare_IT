import { Layers3, Activity, LockKeyhole, Gauge, MapPin, Radio, UsersRound, BadgeIndianRupee } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

export default function WhyChooseUs() {
  const items = [[Layers3,'End-to-End IT Support','Support across systems, networks, security and infrastructure.'],[Activity,'Preventive Maintenance','Regular care that helps reduce avoidable downtime.'],[LockKeyhole,'Secure & Reliable Setup','Practical configurations built around dependable operation.'],[Gauge,'Minimized Downtime','Responsive diagnosis and clear resolution priorities.'],[MapPin,'On-site Support','Technical assistance at your location when required.'],[Radio,'Remote Support','Convenient troubleshooting for suitable issues.'],[UsersRound,'Experienced Technical Team','Direct support from people who understand the technology.'],[BadgeIndianRupee,'Affordable Solutions','Clear, need-led recommendations with value in mind.']]
  return <section className="section why-section"><div className="container"><SectionHeader eyebrow="Why choose us" title="Support built around continuity" text="A dependable IT partner for day-to-day needs and longer-term infrastructure goals." /><div className="why-grid">{items.map(([Icon,title,text]) => <article key={title}><span><Icon size={22} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
}
