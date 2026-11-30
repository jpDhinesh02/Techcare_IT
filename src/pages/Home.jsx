import Hero from '../sections/Hero'
import TrustSection from '../sections/TrustSection'
import ServicesSection from '../sections/ServicesSection'
import BusinessSolutions from '../sections/BusinessSolutions'
import HomeSolutions from '../sections/HomeSolutions'
import WhyChooseUs from '../sections/WhyChooseUs'
import AboutSection from '../sections/AboutSection'
import TeamSection from '../sections/TeamSection'
import ContactSection from '../sections/ContactSection'

export default function Home() { return <><Hero /><TrustSection /><ServicesSection limit={6} /><BusinessSolutions /><HomeSolutions /><WhyChooseUs /><AboutSection /><TeamSection /><ContactSection /></> }
