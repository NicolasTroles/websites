# Valmir Maldonado

Site do **Maldonado Corretor de Imóveis** (São José dos Pinhais, PR). Refaz o site atual,
valmirmaldonado.com.br: mesma abertura, mesma fonte e mesma ordem de conteúdo, com as seções
que hoje aparecem como texto corrido.

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, React 19 e three.js.

## Rodar

```bash
npm install
npm run dev
npm run lint
npm run build && npm start
```

## Onde mexer

| O quê                                       | Onde                                                                  |
| ------------------------------------------- | --------------------------------------------------------------------- |
| Telefone, endereço, horário, CRECI, SEO     | `src/config/site.config.ts`                                           |
| Imóveis, etapas, depoimentos, perguntas     | `src/config/content.ts`                                               |
| Fotos dos imóveis                           | `public/imoveis/<ref>.webp`                                           |
| Paleta e estilos                            | `src/app/globals.css`                                                 |
| Rua em 3D                                   | `src/lib/streetScene.ts`, `src/components/Scene.tsx` e `Walk.tsx`     |

## Pendências com o cliente

- Quais dos quatro imóveis ainda estão à venda, e os preços.
- Fotos dos imóveis em alta e sem a tarja do Instagram (as atuais têm 640 px).
- Retrato em alta resolução (o atual foi recortado de um post do Instagram, 300 px).
- Logo em vetor (o atual foi redesenhado em SVG a partir da foto de perfil).
- Conferir os textos em primeira pessoa e as quatro etapas da compra.
- Licença da foto da rua, que veio do tema Kubio do site atual.
