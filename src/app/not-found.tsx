import Link from 'next/link';
import { TarotCard } from '@/components/TarotCard';

export default function NotFound() {
  return (
    <main
      id="conteudo"
      className="table-light grid min-h-svh place-content-center justify-items-center gap-6 px-6 pt-24 pb-28 text-center"
    >
      <TarotCard name="back" sizes="180px" className="w-40 rotate-3" />
      <h1 className="text-[clamp(2.25rem,5vw,3.75rem)]">Esta carta não está no baralho</h1>
      <p>A página que você procura não existe ou mudou de endereço.</p>
      <Link href="/" className="btn btn-gold">
        Voltar ao início
      </Link>
    </main>
  );
}
