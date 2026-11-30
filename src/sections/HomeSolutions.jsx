import { Laptop, MonitorCog, Wifi, Router, Printer, Cctv, Cpu, AppWindow, Network } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import Button from '../components/Button'

export default function HomeSolutions({ full = false }) {
  const items = [[Laptop,'Laptop repair'],[MonitorCog,'Desktop repair'],[AppWindow,'Windows installation'],[Wifi,'Wi-Fi problems'],[Router,'Router setup'],[Printer,'Printer setup'],[Cctv,'CCTV installation'],[Cpu,'Computer upgrades'],[AppWindow,'Software troubleshooting'],[Network,'Home network setup']]
  return <section className="section home-section"><div className="container"><div className="home-layout"><div className="home-panel"><div className="home-panel-grid" /><div className="home-device"><div /><span /><span /><span /></div></div><div><SectionHeader eyebrow="Home IT solutions" title="Technology Support for Your Home." text="Friendly, practical assistance for the computers, networks and connected devices your family relies on." /><div className="home-services">{items.slice(0, full ? items.length : 8).map(([Icon,title]) => <div key={title}><Icon size={18} /><span>{title}</span></div>)}</div><Button to="/contact">Book Home IT Support</Button></div></div></div></section>
}
