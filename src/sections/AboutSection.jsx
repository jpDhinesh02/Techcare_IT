import { Target, ShieldCheck, Handshake, TrendingUp } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'

export default function AboutSection({ full = false }) {
  return <section className="section about-section"><div className="container about-layout"><div className="about-visual"><div className="about-orbit"><div className="about-core"><Target size={44} /></div><span className="orbit-a" /><span className="orbit-b" /><span className="orbit-c" /></div></div><div><SectionHeader eyebrow="About Take Care IT Support" title="A reliable technology partner for every environment." text="Take Care IT Support provides technical support, infrastructure services, network solutions, security, maintenance and cloud assistance for businesses and homes in Coimbatore." />{full && <p className="about-detail">Our approach is practical and customer-first: understand the requirement, recommend a suitable solution, implement it carefully and remain available for support. We focus on reliability, customer satisfaction, proactive maintenance, business continuity and cost-effective service.</p>}<div className="about-values"><span><ShieldCheck /> Reliability</span><span><Handshake /> Customer-first</span><span><TrendingUp /> Continuity</span></div>{!full && <Button to="/about">More About Us</Button>}</div></div></section>
}
