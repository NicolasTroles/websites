import { HouseMark } from '@/components/Brand';

export default function NotFound() {
  return (
    <main
      id="conteudo"
      className="bg-navy grid min-h-svh place-content-center justify-items-center gap-6 px-6 pt-24 pb-28 text-center text-white"
    >
      <HouseMark className="h-24 w-auto" />
      <h1 className="h2">Não tem ninguém neste endereço</h1>
      <p>A página que você procura não existe ou mudou de lugar.</p>
      {/* Plain anchor: a full load remounts the street scene from the top. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" className="btn btn-gold">
        Voltar ao início
      </a>
    </main>
  );
}
