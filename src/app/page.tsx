import { Reading } from '@/components/Reading';
import { About, AboutTarot, Faq, HowItWorks } from '@/components/Sections';

export default function Home() {
  return (
    <main id="conteudo">
      <Reading />
      <AboutTarot />
      <HowItWorks />
      <About />
      <Faq />
    </main>
  );
}
