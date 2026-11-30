import { motion } from 'framer-motion'
import { MessageCircle, ShieldCheck, Clock3, Server } from 'lucide-react'
import Button from '../components/Button'
import { businessConfig } from '../config/businessConfig'

export default function Hero() {
  const wa = businessConfig.whatsapp ? `https://wa.me/${businessConfig.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(businessConfig.whatsappMessage)}` : '/contact'
  return (
    <section className="hero-section">
      <div className="hero-grid-bg" />
      <div className="container hero-layout">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="hero-kicker"><span /> IT infrastructure & support</div>
          <h1>Reliable IT Support.<br /><em>Built for Your Business.</em></h1>
          <p>From everyday computer issues to complete IT infrastructure, we provide reliable technology solutions for businesses and homes in Coimbatore.</p>
          <div className="hero-actions"><Button to="/services">Explore Our Services</Button>{businessConfig.whatsapp ? <a className="button button-hero-secondary" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp Enquiry</a> : <Button to="/contact" variant="outline">Contact Our Team</Button>}</div>
          <div className="hero-proof"><span><ShieldCheck size={18} />Professional support</span><span><Clock3 size={18} />Responsive service</span></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.12 }}>
          <div className="server-visual">
            <div className="server-top"><span /><span /><span /></div>
            {[0,1,2,3].map(i => <div className="server-unit" key={i}><div className="server-leds"><i /><i /><i /></div><div className="server-line" /><div className="server-drive" /></div>)}
          </div>
          <div className="network-panel"><span className="network-label">Network status</span><div className="network-status"><i />All systems operational</div></div>
          <div className="floating-stat"><Server size={20} /><div><strong>Infrastructure</strong><span>Designed for continuity</span></div></div>
        </motion.div>
      </div>
    </section>
  )
}
