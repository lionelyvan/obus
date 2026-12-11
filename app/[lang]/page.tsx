import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { ProblemSection } from '@/components/problem-section'
import { SolutionSection } from '@/components/solution-section'
import { WorkSection } from '@/components/work-section'
import { OffersSection } from '@/components/offers-section'
import { MethodSection } from '@/components/method-section'
import { WhyUsSection } from '@/components/why-us-section'
import { FaqSection } from '@/components/faq-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'

/** Page order = conversion path: promise → problem → solution → proof → offers → method → why → FAQ → ask. */
export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <WorkSection />
      <OffersSection />
      <MethodSection />
      <WhyUsSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
