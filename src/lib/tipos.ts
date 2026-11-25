import type { Idioma, Traduzido } from './i18n';

/** Um bloco do diagrama de arquitetura: [nome, informação curta, explicação]. */
export type Bloco = [nome: string, info: string, detalhe: string];

export type Trilha = { nome?: string; etapas: Bloco[][] };

export type Par = [titulo: string, texto: string];

export type Projeto = {
  id: string;
  titulo: string;
  categoria: string;
  periodo?: string;
  janela: { arquivo: string; destaque: string; legenda: string };
  tags: string[];
  resumo: string;
  github?: string;
  numeros?: [valor: string, legenda: string][];
  sobre?: string;
  destaques?: Par[];
  arquitetura?: { trilhas: Trilha[]; notas?: Par[] };
  /** Árvore em texto; o que vier depois de " # " vira comentário. */
  pastas?: { nota?: string; arvore: string[] };
};

/** No filmes.json, um texto pode ser único ou ter uma versão por idioma: { "en": "...", "pt": "..." } */
export type FilmeBruto = Omit<Filme, 'titulo' | 'generos' | 'comentario'> & {
  titulo: string | Traduzido<string>;
  generos: string[] | Traduzido<string[]>;
  comentario?: string | Traduzido<string>;
};

export type Filme = {
  titulo: string;
  ano: number;
  direcao?: string;
  generos: string[];
  /** de 0 a 5 */
  nota?: number;
  comentario?: string;
  /** rascunhos só aparecem no ambiente de desenvolvimento */
  rascunho?: boolean;
};

export type Post = {
  slug: string;
  titulo: string;
  data: string;
  resumo: string;
  tags: string[];
  rascunho: boolean;
  /** idioma em que o texto foi escrito */
  idioma: Idioma;
  html: string;
};
