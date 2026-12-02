import { Actions } from '@/components/Actions';
import { FloatField } from '@/components/FloatField';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Band } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { ScrollFx } from '@/components/ScrollFx';
import { Contact, Faq, Gifts, Products, Visit } from '@/components/Sections';

// Flow: who we are (still hero, scrubbed manifesto) → what we sell →
// gifts → where to find us → doubts → conversion.
export default function Home() {
  return (
    <>
      <ScrollFx />
      <FloatField />
      <Header />
      <main id="conteudo">
        <Band />
        <Marquee />
        <Products />
        <Gifts />
        <Visit />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Actions />
    </>
  );
}
