# Lixamento Curitiba

Site institucional do Marcos (lixamento e acabamento de pisos, Curitiba). Next.js, TypeScript, Tailwind e three.js.

```bash
npm install
npm run dev
npm run build
```

Os dados do negócio ficam em `src/config/site.config.ts` e o conteúdo das seções em `src/config/content.ts`. Campos marcados com `TODO` ainda precisam de confirmação do cliente.

A cena 3D do piso fica em `src/lib/floorScene.ts` e só é carregada quando a seção "Como é feito" se aproxima da tela.
