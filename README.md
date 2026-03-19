# helloword

App Angular (Hello World) na raiz do repositório.

## Desenvolvimento

```bash
npm install
npm start
```

Abra [http://localhost:4200](http://localhost:4200).

## Build

```bash
npm run build
```

Saída: `dist/helloword/browser`

## Deploy na Vercel

- **Root Directory:** `.` (raiz do repo)
- **Build Command:** `npm run build`
- **Output Directory:** `dist/helloword/browser`

O arquivo `vercel.json` já configura SPA (rewrites para `index.html`).
