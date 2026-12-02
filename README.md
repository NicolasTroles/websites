# Castanha Brasil — Assistência Técnica

Site institucional one-page do **Castanha Brasil**, assistência técnica de refrigeração e máquinas
residencial: geladeira, freezer, máquina de lavar, secadora de roupa e micro-ondas.

Next.js 16 (App Router) + TypeScript + Tailwind 4 + three.js. Conteúdo em português do Brasil,
código em inglês.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Onde mexer

| O quê                                                  | Onde                                                   |
| ------------------------------------------------------ | ------------------------------------------------------ |
| Dados do negócio (telefone, WhatsApp, SEO, região)     | `src/config/site.config.ts`                            |
| Aparelhos, passos do atendimento, perguntas frequentes | `src/config/content.ts`                                |
| Cena 3D do circuito de refrigeração (scroll)           | `src/lib/coolingScene.ts` + `src/components/Scene.tsx` |
| Foto de fundo do hero                                  | `public/brand/donizete-hero.webp`                      |

## Pendências com o cliente

Marcadas com `TODO: confirm with client` no código:

- Cidade e bairros atendidos (hoje: Curitiba e região, a partir do DDD 41).
- Endereço, horário de atendimento e redes sociais.
- Textos de sintomas, passos e perguntas frequentes são genéricos; sem promessa de preço, prazo
  ou garantia até ele confirmar.
- Logo em alta resolução (hoje o nome é desenhado em código) e foto melhor do técnico.
- Domínio definitivo (hoje `donizete.vercel.app` em `site.seo.url`).
