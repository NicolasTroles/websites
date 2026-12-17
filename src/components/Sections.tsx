import { ArrowUpRight, Plus, Star } from 'lucide-react';
import Image from 'next/image';
import { coaches, faq, services, site, testimonials, whatsappFor } from '@/config/site.config';
import { WhatsAppIcon } from './Brand';
import { Parallax } from './Parallax';
import { Photo } from './Photo';
import { Reveal } from './Reveal';
import { Schedule } from './Schedule';

/** Section tag styled like the round card a ring girl carries. */
function Round({ n, label, dark = false }: { n: number; label: string; dark?: boolean }) {
  return (
    <p className="flex items-center gap-3 text-xs font-bold tracking-[0.3em] uppercase">
      <span className="bg-red text-chalk px-2.5 py-1">Round {n}</span>
      <span className={dark ? 'text-mist' : 'text-ink-soft'}>{label}</span>
    </p>
  );
}

const moves = ['Jab', 'Direto', 'Cruzado', 'Uppercut', 'Esquiva', 'Pêndulo', 'Guarda alta'];

export function Ticker() {
  const row = moves.flatMap((m) => [m, '★']);
  return (
    <div aria-hidden="true" className="bg-red overflow-hidden py-4 select-none">
      <div className="animate-ticker flex w-max gap-8">
        {[...row, ...row, ...row, ...row].map((word, i) => (
          <span key={i} className="font-display text-3xl tracking-wide uppercase sm:text-4xl">
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Studio() {
  return (
    <section
      id="estudio"
      aria-labelledby="estudio-title"
      className="bg-paper text-ink relative overflow-hidden py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <Round n={1} label="O estúdio" />
          <Reveal variant="wipe">
            <h2
              id="estudio-title"
              className="font-display mt-6 text-6xl leading-[0.92] uppercase sm:text-7xl"
            >
              Boxe levado <span className="text-red-deep">a sério</span>
            </h2>
          </Reveal>
          <Reveal className="mt-8 space-y-5 text-lg leading-relaxed">
            <p>
              O Studio Billy Boxing ensina boxe e condicionamento físico desde {site.foundedYear}.
              Tem estrutura de academia de luta: sacos de vários pesos, manoplas, corda, tatame,
              chuveiro e banheiro.
            </p>
            <p>
              As aulas são dadas por professores de boxe, o Billy de manhã e a Cris à noite. A
              técnica é corrigida golpe a golpe, com método e acompanhamento, tanto para quem está
              começando quanto para quem já luta.
            </p>
          </Reveal>
          <ul className="border-ink/15 mt-10 grid grid-cols-2 border-t text-sm font-semibold">
            {[
              ['Desde', String(site.foundedYear)],
              ['Turmas', '7h · 18h · 19h'],
              ['Estrutura', 'Chuveiro e banheiro'],
              ['Wellhub', 'A partir do Silver'],
            ].map(([k, v]) => (
              <li
                key={k}
                className="border-ink/15 border-b py-4 pr-4 odd:border-r odd:pr-4 even:pl-5"
              >
                <span className="text-ink-soft block text-xs tracking-[0.2em] uppercase">{k}</span>
                <span className="font-display mt-1 block text-2xl font-normal uppercase">{v}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Photo stack, each layer at its own scroll speed. */}
        <div className="relative min-h-[560px]">
          <Parallax speed={0.06} className="absolute top-0 left-0 w-[72%]">
            <Photo
              src="/fotos/manopla.jpg"
              alt="Professor de camiseta vermelha segurando a manopla enquanto o aluno solta um soco, no salão do Studio Billy Boxing"
              caption="Professor na manopla com um aluno."
              prompt=""
              className="aspect-[4/5]"
              sizes="(min-width: 1024px) 34vw, 72vw"
            />
          </Parallax>
          <Parallax speed={-0.12} className="absolute right-0 bottom-0 w-[58%]">
            <Photo
              src="/fotos/turma-funcional.jpg"
              alt="Turma fazendo exercício de condicionamento no chão do estúdio, com sacos de pancada ao fundo"
              caption="Turma no condicionamento físico."
              prompt=""
              className="aspect-square shadow-[12px_12px_0_#cf2a2f]"
              tone="dark"
              sizes="(min-width: 1024px) 28vw, 58vw"
            />
          </Parallax>
        </div>
      </div>
    </section>
  );
}

export function Trainings() {
  return (
    <section
      id="treinos"
      aria-labelledby="treinos-title"
      className="bg-navy relative overflow-hidden py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_18rem] lg:items-end">
          <div>
            <Round n={2} label="Treinos" dark />
            <Reveal variant="wipe">
              <h2
                id="treinos-title"
                className="font-display mt-6 max-w-4xl text-6xl leading-[0.92] uppercase sm:text-7xl"
              >
                O que dá para treinar aqui
              </h2>
            </Reveal>
          </div>
          <Parallax speed={-0.1} className="hidden lg:block">
            <Photo
              src="/fotos/saco.jpg"
              alt="Aluno de luva vermelha batendo no saco de pancada"
              caption="Aluno no saco de pancada."
              prompt=""
              className="aspect-[3/4] -rotate-2 shadow-[10px_10px_0_#cf2a2f]"
              sizes="288px"
            />
          </Parallax>
        </div>

        {/* Fight card: one bout per line. */}
        <ol className="border-chalk/20 mt-14 border-t">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 80} className="border-chalk/20 border-b">
              <a
                href={whatsappFor(
                  `Olá! Quero saber mais sobre ${s.title.toLowerCase()} no Studio Billy Boxing.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-3 py-8 transition-colors duration-200 sm:grid-cols-[5rem_1fr_auto] sm:items-center sm:gap-8"
              >
                <span className="font-display text-red-bright text-4xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="font-display group-hover:text-red-bright block text-4xl uppercase transition-colors duration-200 sm:text-5xl">
                    {s.title}
                  </span>
                  <span className="text-mist mt-3 block max-w-2xl leading-relaxed">
                    {s.description}
                  </span>
                </span>
                <span className="flex items-center gap-3 sm:justify-end">
                  <span className="border-chalk/30 border px-3 py-1 text-xs font-bold tracking-[0.2em] uppercase">
                    {s.detail}
                  </span>
                  <ArrowUpRight
                    className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                  />
                  <span className="sr-only">Perguntar no WhatsApp (abre em nova aba)</span>
                </span>
              </a>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Hours() {
  return (
    <section
      id="horarios"
      aria-labelledby="horarios-title"
      className="bg-red relative overflow-hidden py-24 lg:py-32"
    >
      {/* The empty gym behind the red, like the studio's own schedule poster. */}
      <Parallax speed={0.12} className="absolute inset-x-0 -inset-y-24">
        <Image
          src="/fotos/salao.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30 mix-blend-multiply grayscale"
        />
      </Parallax>
      <div
        aria-hidden="true"
        className="halftone text-ink/20 absolute inset-y-0 right-0 w-1/2 [mask-image:linear-gradient(to_left,black,transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <p className="flex items-center gap-3 text-xs font-bold tracking-[0.3em] uppercase">
          <span className="bg-ink text-chalk px-2.5 py-1">Round 3</span>
          <span>Horários</span>
        </p>
        <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2
            id="horarios-title"
            className="font-display text-6xl leading-[0.92] uppercase sm:text-7xl"
          >
            Grade de horários
          </h2>
          <p className="max-w-md text-lg leading-relaxed">
            Turma de manhã com o Billy na segunda, quarta e sexta. À noite, todo dia útil, duas
            turmas com a Cris.
          </p>
        </div>
        <div className="mt-12">
          <Schedule />
        </div>
      </div>
    </section>
  );
}

export function Coaches() {
  return (
    <section
      id="professores"
      aria-labelledby="professores-title"
      className="bg-ink relative overflow-hidden py-24 lg:py-32"
    >
      <Parallax
        axis="x"
        speed={0.3}
        className="pointer-events-none absolute top-10 left-0 select-none"
      >
        <p
          aria-hidden="true"
          className="font-display type-outline text-chalk/[0.08] text-[22vw] leading-none whitespace-nowrap"
        >
          CORNER CORNER
        </p>
      </Parallax>
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Round n={4} label="Professores" dark />
        <h2
          id="professores-title"
          className="font-display mt-6 text-6xl leading-[0.92] uppercase sm:text-7xl"
        >
          Quem fica no seu corner
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {coaches.map((c, i) => (
            <Reveal key={c.name} delay={i * 120} className={i === 1 ? 'md:mt-20' : ''}>
              <Photo
                src={c.photo}
                alt={`Prof. ${c.name}, do Studio Billy Boxing`}
                caption={`Retrato do Prof. ${c.name}, de preferência com luva ou manopla.`}
                prompt={c.prompt}
                className="aspect-[4/5]"
                tone="dark"
                sizes="(min-width: 768px) 45vw, 100vw"
              />
              <div className="border-red mt-6 border-l-4 pl-5">
                <p className="text-red-bright text-xs font-bold tracking-[0.3em] uppercase">
                  {c.role}
                </p>
                <h3 className="font-display mt-1 text-5xl uppercase">Prof. {c.name}</h3>
                <p className="text-mist mt-3 leading-relaxed">{c.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section aria-labelledby="avaliacoes-title" className="bg-paper text-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Round n={5} label="Quem treina" />
        <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2
            id="avaliacoes-title"
            className="font-display text-6xl leading-[0.92] uppercase sm:text-7xl"
          >
            O que os alunos dizem
          </h2>
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-ink hover:bg-ink hover:text-paper inline-flex min-h-12 items-center gap-2 self-start border-2 px-5 text-sm font-bold tracking-wider uppercase transition-colors duration-200"
          >
            Ver avaliações no Google
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.author} delay={i * 90}>
              <a
                href={site.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-chalk border-red flex h-full flex-col border-t-4 p-7 shadow-[6px_6px_0_#0a1229] transition-transform duration-200 hover:-translate-y-1"
              >
                <span className="text-red flex gap-1" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }, (_, k) => (
                    <Star key={k} className="h-4.5 w-4.5 fill-current" aria-hidden="true" />
                  ))}
                </span>
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed">“{t.text}”</blockquote>
                <span className="border-ink/10 mt-6 flex items-end justify-between gap-4 border-t pt-4">
                  <span>
                    <span className="block font-bold">{t.author}</span>
                    <span className="text-ink-soft text-sm">Avaliação no Google</span>
                  </span>
                  <ArrowUpRight
                    className="text-ink-soft h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only"> (abre as avaliações no Google em nova aba)</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-title"
      className="bg-paper-deep text-ink py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <Round n={6} label="Antes da primeira aula" />
          <h2
            id="duvidas-title"
            className="font-display mt-6 text-6xl leading-[0.92] uppercase sm:text-7xl"
          >
            Dúvidas de quem vai começar
          </h2>
          <a
            href={whatsappFor(
              'Olá! Tenho uma dúvida antes de começar a treinar no Studio Billy Boxing.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-ink text-chalk hover:bg-red-deep mt-8 inline-flex min-h-12 items-center gap-2 px-5 text-sm font-bold tracking-wider uppercase transition-colors duration-200"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
            Perguntar no WhatsApp
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
        <div className="border-ink/20 border-t">
          {faq.map((item) => (
            <details key={item.q} className="group border-ink/20 border-b">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-bold [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  className="text-red-deep h-6 w-6 shrink-0 transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-ink-soft pb-6 text-lg leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
