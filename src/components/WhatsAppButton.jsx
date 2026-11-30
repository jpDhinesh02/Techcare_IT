import { MessageCircle } from 'lucide-react'
import { businessConfig } from '../config/businessConfig'

export default function WhatsAppButton() {
  if (!businessConfig.whatsapp) return null
  const url = `https://wa.me/${businessConfig.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(businessConfig.whatsappMessage)}`
  return <a className="whatsapp-float" href={url} target="_blank" rel="noopener noreferrer" aria-label="Contact Take Care IT Support on WhatsApp"><MessageCircle size={25} /><span>WhatsApp</span></a>
}
