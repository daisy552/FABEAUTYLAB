import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { ServicesSection } from '@/components/services-section'
import { LashPricingSection } from '@/components/lash-pricing-section'
import { GallerySection } from '@/components/gallery-section'
import { BookingSection } from '@/components/booking-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <LashPricingSection />
        <GallerySection />
        <TestimonialsSection />
        <BookingSection />
      </main>
      <SiteFooter />
    </>
  )
}
