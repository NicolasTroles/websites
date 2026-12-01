import { Actions } from '@/components/Actions';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Diamond, Marquee, Restoration, Services } from '@/components/Sections';

// Flow: who they are → what they're best at (the 3D restoration) → the
// diamond-cut explainer + FAQ → everything else they do → conversion.
export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Restoration />
        <Diamond />
        <Services />
        <Contact />
      </main>
      <Footer />
      <Actions />
    </>
  );
}
