# SUPER KO (Vite + React)

## Rodar localmente (opcional)
1) `npm install`
2) `npm run dev`

## Build
- `npm run build` (gera a pasta `dist/`)

## Deploy via GitHub -> Vercel
1) Crie um repositório no GitHub (ex: `super-ko`).
2) Suba TODOS os arquivos deste projeto para o repositório (commit + push).
3) Na Vercel: **New Project** -> selecione o repo.
4) Framework: **Vite** (detecta automaticamente)
5) Build Command: `npm run build`
6) Output Directory: `dist`
7) Deploy.

Obs.: este projeto usa `base: './'` no `vite.config.js` para funcionar também em GitHub Pages.
