import { Link } from 'react-router-dom'
import { Camera, ThumbsUp, BriefcaseBusiness, MapPin, Mail, Phone } from 'lucide-react'
import { businessConfig } from '../config/businessConfig'

const currentYear = 2026

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand brand-footer" to="/"><span className="brand-mark">TC</span><span className="brand-copy"><strong>Take Care</strong><small>IT Support</small></span></Link>
          <p>Reliable IT support and infrastructure services for businesses and homes in Coimbatore.</p>
        </div>
        <div><h3>Quick links</h3><Link to="/">Home</Link><Link to="/services">Services</Link><Link to="/business-solutions">Business Solutions</Link><Link to="/home-solutions">Home Solutions</Link><Link to="/about">About Us</Link><Link to="/team">Our Team</Link><Link to="/contact">Contact</Link></div>
        <div><h3>Services</h3><Link to="/services">Laptop & Desktop</Link><Link to="/services">Network & Wi-Fi</Link><Link to="/services">CCTV Installation</Link><Link to="/services">Server Support</Link><Link to="/services">AMC Services</Link><Link to="/services">Cloud & Azure</Link></div>
        <div>
          <h3>Contact</h3>
          <p className="footer-contact"><MapPin size={17} />{businessConfig.address}</p>
          {businessConfig.email && <a className="footer-contact" href={`mailto:${businessConfig.email}`}><Mail size={17} />{businessConfig.email}</a>}
          {businessConfig.phones.primary && <a className="footer-contact" href={`tel:${businessConfig.phones.primary}`}><Phone size={17} />{businessConfig.phones.primary}</a>}
          <div className="social-row">
            {businessConfig.socials.instagram && <a href={businessConfig.socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Camera /></a>}
            {businessConfig.socials.facebook && <a href={businessConfig.socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><ThumbsUp /></a>}
            {businessConfig.socials.linkedin && <a href={businessConfig.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><BriefcaseBusiness /></a>}
          </div>
        </div>
      </div>
      <div className="container footer-bottom"><span>© {currentYear} {businessConfig.name}. All rights reserved.</span><span>IT Support Coimbatore</span></div>
    </footer>
  )
}
