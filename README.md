# Símbolos que Guiam

Site da **Nathalia Ferreira**, cartomante em Curitiba. Substitui o site antigo feito no Google Sites.

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · three.js

## Rodar

```bash
npm install
npm run dev
npm run lint
npm run build && npm start
```

## Onde mexer

| O quê                                    | Onde                                    |
| ---------------------------------------- | --------------------------------------- |
| WhatsApp, redes sociais, domínio, SEO    | `src/config/site.config.ts`             |
| Consultas, passo a passo, dúvidas        | `src/config/content.ts`                 |
| Textos das políticas                     | `src/config/policies.ts`                |
| Paleta e tipografia                      | `src/app/globals.css` (`@theme`)        |
| Cena 3D das cartas                       | `src/lib/readingScene.ts`               |
| Desenho das cartas (gera `public/cards`) | `scripts/cards/cards.html`, `render.sh` |

## Pendências com o cliente

- Confirmar o domínio final (`site.seo.url`).
- Confirmar qual carta representa cada consulta.
- Decidir se os preços aparecem no site.
- Avaliar com um advogado se a política de reembolso deve citar o direito de arrependimento de 7 dias (CDC, art. 49).
