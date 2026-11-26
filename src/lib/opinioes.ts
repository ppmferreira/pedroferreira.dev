import type { Idioma } from './i18n';

/**
 * Separa um arquivo de opinião pelas linhas `[pt]` e `[en]`.
 * O que vier antes da primeira marca (ou um arquivo sem marcas) é português.
 */
export function porIdiomas(texto: string) {
  const [inicio, ...resto] = texto.replace(/^\uFEFF/, '').split(/^[ \t]*\[(pt|en)\][ \t]*$/im);
  const partes: Record<Idioma, string> = { en: '', pt: inicio };
  for (let i = 0; i < resto.length; i += 2) partes[resto[i].toLowerCase() as Idioma] += `\n\n${resto[i + 1]}`;
  return { en: partes.en.trim(), pt: partes.pt.trim() };
}
