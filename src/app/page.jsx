// A página é só a ordem das seções (a mesma do PDF). Para mudar a ordem, mova as linhas.
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Problems from '@/components/Problems';
import Services from '@/components/Services';
import HowItWorks from '@/components/HowItWorks';
import BeforeAfter from '@/components/BeforeAfter';
import About from '@/components/About';
import Plans from '@/components/Plans';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problems />
        <Services />
        <HowItWorks />
        <BeforeAfter />
        <About />
        <Plans />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
