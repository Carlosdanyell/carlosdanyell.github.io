import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Currículos publicados por idioma e tema (copiados de assets-origem/ pelo `npm run images`).
const RESUME_FILES = {
  pt: { light: 'public/curriculo-carlos-danyell.pdf', dark: 'public/curriculo-carlos-danyell-escuro.pdf' },
  en: { light: 'public/resume-carlos-danyell.pdf', dark: 'public/resume-carlos-danyell-dark.pdf' },
}

// Pré-carrega as fontes usadas acima da dobra. Os nomes só existem depois do
// bundle (têm hash), por isso a injeção acontece no transformIndexHtml.
function preloadFonts(): Plugin {
  const wanted = [/sora-latin-wght-normal.*\.woff2$/, /geist-latin.*\.woff2$/]
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml(_html, ctx) {
      if (!ctx.bundle) return []
      return Object.keys(ctx.bundle)
        .filter((file) => wanted.some((re) => re.test(file)))
        .map((file) => ({
          tag: 'link',
          attrs: { rel: 'preload', href: `/${file}`, as: 'font', type: 'font/woff2', crossorigin: '' },
          injectTo: 'head' as const,
        }))
    },
  }
}

export default defineConfig({
  // Site de usuário: publicado na raiz do domínio.
  base: '/',
  plugins: [react(), tailwindcss(), preloadFonts()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  define: {
    // O botão "Baixar currículo" usa o PDF do idioma e do tema ativos e só aparece se algum existir em public/.
    __RESUMES__: JSON.stringify({
      pt: { light: existsSync(RESUME_FILES.pt.light), dark: existsSync(RESUME_FILES.pt.dark) },
      en: { light: existsSync(RESUME_FILES.en.light), dark: existsSync(RESUME_FILES.en.dark) },
    }),
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
  },
})
