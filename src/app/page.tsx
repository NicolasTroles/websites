import { Contact } from '@/components/Contact';
import { Hero } from '@/components/Hero';
import { About, Deals, Faq, Listings, Testimonials } from '@/components/Sections';

export default function Home() {
  return (
    <main id="conteudo">
      <Hero />
      <Deals />
      <About />
      <Listings />
      <Testimonials />
      <Faq />
      <Contact />
    </main>
  );
}
