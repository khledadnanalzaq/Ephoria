import { getDictionary } from '@/lib/dictionary'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import BeforeAfter from '@/components/BeforeAfter'
import WhyUs from '@/components/WhyUs'
import Location from '@/components/Location'
import Testimonials from '@/components/Testimonials'
import AppointmentCTA from '@/components/AppointmentCTA'
import Footer from '@/components/Footer'

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
    <main>
      <Header dict={dict} lang={lang} />
      <Hero dict={dict} lang={lang} />
      <About dict={dict} lang={lang} />
      <Services dict={dict} lang={lang} />
      <BeforeAfter dict={dict} lang={lang} />
      <WhyUs dict={dict} lang={lang} />
      <Location dict={dict} lang={lang} />
      <Testimonials dict={dict} lang={lang} />
      <AppointmentCTA dict={dict} lang={lang} />
      <Footer dict={dict} lang={lang} />
    </main>
  )
}
