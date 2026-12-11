/// <reference types="vite/client" />

/** Definido no vite.config: quais currículos (PT/EN × claro/escuro) existem em public/. */
declare const __RESUMES__: Record<'pt' | 'en', Record<'light' | 'dark', boolean>>
