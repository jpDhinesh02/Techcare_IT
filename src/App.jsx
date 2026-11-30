import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import NotFound from './components/NotFound'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Services from './pages/Services'
import BusinessSolutions from './pages/BusinessSolutions'
import HomeSolutions from './pages/HomeSolutions'
import About from './pages/About'
import Team from './pages/Team'
import Contact from './pages/Contact'

const meta = {
  '/': [
    'IT Support Coimbatore | Take Care IT Support',
    'Reliable IT support, computer service, network setup and AMC services for businesses and homes in Coimbatore.',
  ],
  '/services': [
    'IT Services Coimbatore | Take Care IT Support',
    'Computer, laptop, Windows, networking, CCTV, server, cloud and printer support in Coimbatore.',
  ],
  '/business-solutions': [
    'Business IT Support Coimbatore | Take Care IT Support',
    'Office IT setup, network infrastructure, managed IT support and AMC services in Coimbatore.',
  ],
  '/home-solutions': [
    'Home IT Support Coimbatore | Take Care IT Support',
    'Laptop repair, desktop support, Wi-Fi setup, printer support and CCTV installation for homes in Coimbatore.',
  ],
  '/about': [
    'About Us | Take Care IT Support Coimbatore',
    'Learn about our customer-first approach to reliable IT support and infrastructure services.',
  ],
  '/team': [
    'Our Team | Take Care IT Support',
    'Meet the technical team supporting homes and businesses in Coimbatore.',
  ],
  '/contact': [
    'Contact IT Support in Coimbatore | Take Care IT Support',
    'Request on-site or remote IT support, infrastructure assistance or an AMC in Coimbatore.',
  ],
}

function RouteMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const [title, description] = meta[pathname] || meta['/']
    document.title = title
    const descriptionTag = document.querySelector('meta[name="description"]')
    if (descriptionTag) descriptionTag.setAttribute('content', description)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteMeta />
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/business-solutions" element={<BusinessSolutions />} />
          <Route path="/home-solutions" element={<HomeSolutions />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </BrowserRouter>
  )
}
