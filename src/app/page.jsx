import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Problems from '@/components/Problems';
import Servicos from '@/components/Servicos';
import FaixaFoto from '@/components/FaixaFoto';
import HowItWorks from '@/components/HowItWorks';
import About from '@/components/About';
import TiraImagens from '@/components/TiraImagens';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problems />
        <Servicos />
        <FaixaFoto />
        <HowItWorks />
        <About />
        <TiraImagens />
        <Contact />
      </main>
      <Footer />
    </>
  );
}