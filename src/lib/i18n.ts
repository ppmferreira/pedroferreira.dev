/** Idiomas do site. O inglês é o principal e fica na raiz; o português fica em /pt/. */
export const IDIOMAS = ['en', 'pt'] as const;
export type Idioma = (typeof IDIOMAS)[number];
export const PADRAO: Idioma = 'en';

export const LOCALE: Record<Idioma, string> = { en: 'en-US', pt: 'pt-BR' };

/** Um valor com uma versão por idioma. */
export type Traduzido<T> = Record<Idioma, T>;

/** Texto único (nomes próprios) ou um por idioma: { en: '...', pt: '...' } */
export type Texto = string | Traduzido<string>;

export const traduzir = (v: Texto, idioma: Idioma) => (typeof v === 'string' ? v : v[idioma]);

/** Endereço de uma página no idioma pedido: caminho('pt', '/contact/') → '/pt/contact/' */
export function caminho(idioma: Idioma, rota: string) {
  return idioma === PADRAO ? rota : `/${idioma}${rota}`;
}

export const idiomaDoEndereco = (endereco: string): Idioma => (/^\/pt(\/|$)/.test(endereco) ? 'pt' : PADRAO);

/** Tira o prefixo do idioma: '/pt/contact/' → '/contact/' */
export function rotaSemIdioma(endereco: string) {
  return endereco.replace(/^\/pt(?=\/|$)/, '') || '/';
}
