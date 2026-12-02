import { Actions } from '@/components/Actions';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Results } from '@/components/Results';
import { Diamond, Marquee, Restoration } from '@/components/Sections';
import { Services } from '@/components/Services';
import { Videos } from '@/components/Videos';

// Flow: who they are → what they're best at (the 3D restoration) → everything else
// they do → real before/afters → shop videos → diamond-cut explainer + FAQ → conversion.
export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Restoration />
        <Services />
        <Results />
        <Videos />
        <Diamond />
        <Contact />
      </main>
      <Footer />
      <Actions />
    </>
  );
}
