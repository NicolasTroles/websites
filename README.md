# Studio Billy Boxing

Site institucional do Studio Billy Boxing, estúdio de boxe e condicionamento físico no Capão da Imbuia, Curitiba.

Next.js (App Router), TypeScript, Tailwind 4 e three.js.

## Rodar

```bash
npm install
npm run dev
```

## Onde mexer

- `src/config/site.config.ts`: todos os dados do estúdio (endereço, telefone, grade de horários, professores, perguntas). Campos marcados com `TODO: confirm with client` ainda precisam de confirmação.
- `src/lib/bagScene.ts`: a cena 3D do saco de pancada. Rolar para baixo bate pela esquerda, rolar para cima bate pela direita, clique também bate.
- Fotos: os espaços com "Aqui vai uma foto" mostram um prompt para gerar a imagem. Quando chegar a foto real, coloque o arquivo em `public/` e preencha o `src`.
