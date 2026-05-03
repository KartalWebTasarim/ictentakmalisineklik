import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Products from '@/components/Products'
import BrandValue from '@/components/BrandValue'
import Experience from '@/components/Experience'
import Process from '@/components/Process'
import Applications from '@/components/Applications'
import TrustProofs from '@/components/TrustProofs'
import ServiceAreas from '@/components/ServiceAreas'
import MaterialQuality from '@/components/MaterialQuality'
import FAQ from '@/components/FAQ'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'
import MobileBar from '@/components/MobileBar'

export default function HomePage() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Products />
      <BrandValue />
      <Experience />
      <Process />
      <Applications />
      <TrustProofs />
      <ServiceAreas />
      <MaterialQuality />
      <FAQ />
      <CTA />
      <Footer />
      <MobileBar />
    </main>
  )
}
