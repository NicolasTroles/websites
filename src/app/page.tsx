import { Actions } from '@/components/Actions';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Process } from '@/components/Process';
import { Appliances, Faq, Marquee } from '@/components/Sections';

// Flow: who he is → what he repairs → how the service works (the 3D circuit) →
// common doubts → conversion.
export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Appliances />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Actions />
    </>
  );
}
