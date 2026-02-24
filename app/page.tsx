import Cursor       from '@/components/Cursor'
import SkipLink     from '@/components/SkipLink'
import Nav          from '@/components/Nav'
import Hero         from '@/components/Hero'
import Ticker       from '@/components/Ticker'
import TwoPaths     from '@/components/TwoPaths'
import Services     from '@/components/Services'
import Process      from '@/components/Process'
import Work         from '@/components/Work'
import Testimonials from '@/components/Testimonials'
import About        from '@/components/About'
import WhyUs        from '@/components/WhyUs'
import CTA          from '@/components/CTA'
import FAQ          from '@/components/FAQ'
import Contact      from '@/components/Contact'
import Footer       from '@/components/Footer'
import FloatingCTA  from '@/components/FloatingCTA'

export default function Home() {
  return (
    <>
      {/* Accessibility: skip to main content (client component — needs onFocus/onBlur) */}
      <SkipLink />

      {/* Custom cursor — desktop only, hides itself on touch */}
      <Cursor />

      <Nav />

      <main id="main">
        <Hero />
        <Ticker />
        <TwoPaths />
        <Services />
        <Process />
        <Work />
        <Testimonials />
        <About />
        <WhyUs />
        <CTA />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <FloatingCTA />
    </>
  )
}
