import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'

const initial = { name: '', phone: '', email: '', service: '', location: '', message: '' }

export default function ContactForm() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = 'Please enter your name.'
    if (!values.phone.trim()) next.phone = 'Please enter your phone number.'
    if (!values.email.trim()) next.email = 'Please enter your email.'
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) next.email = 'Please enter a valid email.'
    if (!values.service) next.service = 'Please select a service.'
    if (!values.location.trim()) next.location = 'Please enter your location.'
    if (!values.message.trim()) next.message = 'Please describe your requirement.'
    setErrors(next); return Object.keys(next).length === 0
  }
  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    const form = event.currentTarget
    const data = new URLSearchParams(new FormData(form)).toString()
    try {
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data })
      if (!response.ok) throw new Error('Form submission failed')
      setSubmitted(true)
    } catch {
      setErrors({ form: 'Your browser could not submit the enquiry. Please try again or use the phone or WhatsApp options.' })
    } finally {
      setSubmitting(false)
    }
  }
  const change = (event) => setValues(v => ({ ...v, [event.target.name]: event.target.value }))
  if (submitted) return <div className="form-success" role="status"><CheckCircle2 size={42} /><h3>Thank you for your enquiry</h3><p>Your message has been sent to the Take Care IT Support team.</p><button type="button" onClick={() => { setSubmitted(false); setValues(initial) }}>Send another request</button></div>
  return (
    <form className="contact-form" name="it-support-enquiry" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={handleSubmit} noValidate>
      <input type="hidden" name="form-name" value="it-support-enquiry" /><p className="hidden"><label>Do not fill: <input name="bot-field" /></label></p>
      <div className="form-grid">
        {[
          ['name','Name','text','Your name'], ['phone','Phone number','tel','Phone number'],
          ['email','Email','email','Email address'], ['location','Location','text','Area or locality'],
        ].map(([name,label,type,placeholder]) => <label key={name}>{label}<input name={name} type={type} value={values[name]} onChange={change} placeholder={placeholder} aria-invalid={!!errors[name]} />{errors[name] && <span className="error">{errors[name]}</span>}</label>)}
        <label className="full">Service required<select name="service" value={values.service} onChange={change} aria-invalid={!!errors.service}><option value="">Select a service</option>{['Laptop/Desktop Service','Windows Installation','Networking','Router/Switch Configuration','CCTV','Firewall','Server Support','Printer Support','Remote IT Support','On-site IT Support','AMC','Azure','Cloud Support','Other'].map(v => <option key={v}>{v}</option>)}</select>{errors.service && <span className="error">{errors.service}</span>}</label>
        <label className="full">Message<textarea name="message" rows="5" value={values.message} onChange={change} placeholder="Tell us what you need help with" aria-invalid={!!errors.message} />{errors.message && <span className="error">{errors.message}</span>}</label>
      </div>
      {errors.form && <p className="error" role="alert">{errors.form}</p>}
      <button className="button form-submit" type="submit" disabled={submitting}>{submitting ? 'Sending enquiry…' : 'Send enquiry'} {!submitting && <Send size={17} />}</button>
    </form>
  )
}
