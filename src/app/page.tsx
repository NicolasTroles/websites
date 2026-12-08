import { Contact } from '@/components/Contact';
import { Finishes } from '@/components/Finishes';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Process } from '@/components/Process';
import { Services } from '@/components/Services';
import { Videos } from '@/components/Videos';
import { Works } from '@/components/Works';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <Process />
      <Finishes />
      <Videos />
      <Works />
      <Contact />
    </>
  );
}
