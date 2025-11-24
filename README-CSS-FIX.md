# CSS/Tailwind Fix

I enabled Tailwind CSS v4 for your Vite + React project.

## What I changed
1. **vite.config.js** — added the `@tailwindcss/vite` plugin:
   ```js
   import tailwindcss from '@tailwindcss/vite'
   export default defineConfig({ plugins: [react(), tailwindcss()] })
   ```
2. **src/index.css** — kept `@import "tailwindcss";` and appended a small set of **fallback styles** so the UI remains readable even if Tailwind fails to load.

## How to run
```bash
npm install
npm run dev
```

If you see missing styles, ensure you are running Vite (not a static file preview) so the Tailwind plugin can process CSS.
