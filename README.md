# Nicolini Auto Center

Site institucional one-page da **Nicolini Auto Center** (Bairro Alto, Curitiba): conserto e
diamantação de rodas de liga e de ferro, suspensão, freios, troca de óleo e alinhamento.

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · React 19 · three.js (WebGL).

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build && npm start
```

## Onde mexer

| O quê                                                   | Onde                                                    |
| ------------------------------------------------------- | ------------------------------------------------------- |
| Endereço, telefone, horário, avaliação, SEO             | `src/config/site.config.ts`                             |
| Serviços, passos da restauração, diamantação, perguntas | `src/config/content.ts`                                 |
| Paleta e tipografia                                     | `src/app/globals.css` (`@theme`) + `src/app/layout.tsx` |
| Seções da home e a ordem delas                          | `src/app/page.tsx`                                      |
| Cena 3D da roda sendo restaurada (scroll)               | `src/lib/wheelScene.ts` + `src/components/Scene.tsx`    |

**`site.config.ts` e `content.ts` são a fonte de verdade.** Os mesmos objetos alimentam a página,
o JSON-LD, o sitemap e o `llms.txt`.

## Pendências com o cliente

- Logo em alta resolução (hoje o wordmark é desenhado em código, em `src/components/Brand.tsx`).
- Fotos reais: fachada, rodas antes/depois.
- Horário de funcionamento completo (só se sabe que abre às 08h).
- Confirmar se jateamento e pintura são feitos na casa (passo 03 da restauração).
- Domínio definitivo (`site.seo.url`).
