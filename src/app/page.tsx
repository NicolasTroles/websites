import { BagSection } from '@/components/BagSection';
import { Contact } from '@/components/Contact';
import { Hero } from '@/components/Hero';
import { Coaches, Faq, Hours, Reviews, Studio, Ticker, Trainings } from '@/components/Sections';

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Studio />
      <BagSection />
      <Trainings />
      <Hours />
      <Coaches />
      <Reviews />
      <Faq />
      <Contact />
    </>
  );
}
