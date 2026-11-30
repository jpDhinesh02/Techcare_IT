import { BadgeCheck, Timer, ShieldCheck, Users, BadgeIndianRupee } from 'lucide-react'

export default function TrustSection() {
  const items = [[BadgeCheck,'Professional IT Support'],[Timer,'Quick Response'],[ShieldCheck,'Reliable Service'],[Users,'Experienced Engineers'],[BadgeIndianRupee,'Cost-Effective Solutions']]
  return <section className="trust-strip"><div className="container trust-grid">{items.map(([Icon,label]) => <div key={label}><span><Icon size={21} /></span><strong>{label}</strong></div>)}</div></section>
}
