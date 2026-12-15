// Dados de contato e links. Textos visíveis ficam em src/i18n.

export const profile = {
  name: 'Carlos Danyell da Silva',
  email: 'carlosdanyellnsb@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/carlosdanyell',
  github: 'https://github.com/carlosdanyell',
  siteUrl: 'https://carlosdanyell.github.io',
  /**
   * Currículo por idioma e tema do site. O claro é o padrão (também no HTML pré-renderizado).
   * O `?v=` muda a cada versão nova dos PDFs, para o navegador não servir o arquivo antigo do cache.
   */
  resume: {
    pt: { light: '/curriculo-carlos-danyell.pdf?v=2026-12-15c', dark: '/curriculo-carlos-danyell-escuro.pdf?v=2026-12-15c' },
    en: { light: '/resume-carlos-danyell.pdf?v=2026-12-15c', dark: '/resume-carlos-danyell-dark.pdf?v=2026-12-15c' },
  },
  /** Início na área contábil e pública (estágio na prefeitura). */
  careerStart: [2021, 10] as const,
} as const

/** Anos completos desde o início da carreira contábil, calculados na data atual. */
export function yearsOfExperience(now = new Date()) {
  const [year, month] = profile.careerStart
  const months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month)
  return Math.floor(months / 12)
}
