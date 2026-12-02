import { Actions } from '@/components/Actions';
import { faqs } from '@/config/content';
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
const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
};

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
      <script
        type="application/ld+json"
        // Same text as the visible FAQ (Google requires it). Built from our own config.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
