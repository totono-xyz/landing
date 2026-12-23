import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'
import { ToolsSection } from '@/components/tools-section'
import { HeroSection } from '@/components/hero-section'
import { ServicesSection } from '@/components/services-section'
import { TopNavBar } from '@/components/top-nav-bar'
import { OwnSection } from '@/components/own-section'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <TopNavBar />

      <main className="flex-grow pt-(--nav)">
        <HeroSection />
        <ServicesSection />
        <ToolsSection />
        <OwnSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
