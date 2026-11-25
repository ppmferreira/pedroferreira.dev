import type { Metadata, Viewport } from 'next';
import { caminho, Idioma } from './i18n';
import { textos } from './textos';

export const viewport: Viewport = { themeColor: '#0a0a0a' };

export const metadadosRaiz = (idioma: Idioma): Metadata => ({
  metadataBase: new URL('https://pedroferreira.dev'),
  title: { default: 'Pedro Ferreira', template: '%s | Pedro Ferreira' },
  description: textos[idioma].site.descricao,
});

/** Título, descrição e ligação entre as duas versões de uma página (para os buscadores). */
export function metadados(idioma: Idioma, rota: string, titulo: Metadata['title'], descricao?: string): Metadata {
  return {
    title: titulo,
    ...(descricao ? { description: descricao } : {}),
    alternates: {
      canonical: caminho(idioma, rota),
      languages: { en: caminho('en', rota), 'pt-BR': caminho('pt', rota), 'x-default': caminho('en', rota) },
    },
  };
}
