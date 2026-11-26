import type { Idioma, Texto, Traduzido } from './i18n';

/** Um bloco do diagrama de arquitetura: [nome, informação curta, explicação]. */
export type Bloco = [nome: string, info: string, detalhe: string];

export type Trilha = { nome?: string; etapas: Bloco[][] };

export type Par = [titulo: string, texto: string];

export type Projeto = {
  id: string;
  titulo: string;
  categoria: string;
  periodo?: string;
  janela: { destaque: string; legenda: string };
  /** captura de tela em public/ (ex.: '/img/projetos/x.png'); sem ela aparece o quadro ilustrativo */
  imagem?: string;
  tags: string[];
  resumo: string;
  github?: string;
  numeros?: [valor: string, legenda: string][];
  sobre?: string;
  destaques?: Par[];
  arquitetura?: { trilhas: Trilha[]; notas?: Par[] };
  /** aba "Desafios e soluções"; sem itens, a aba não aparece */
  desafios?: { desafio: string; solucao: string }[];
};

export type Perfil = {
  nomeCompleto: string;
  local: string;
  /** parágrafos da apresentação; aceitam <strong> */
  sobre: string[];
  /** um item pode ser só o nome ou { nome, anos } para mostrar o tempo de uso */
  ferramentas: { grupo: string; itens: (string | { nome: string; anos: number })[] }[];
  /** Da função mais recente para a mais antiga; a primeira aparece como atual. */
  experiencia: {
    cargo: string;
    empresa: string;
    link?: string;
    regime?: string;
    sobreEmpresa?: string;
    periodo: string;
    local?: string;
    descricao: string;
    /** tópicos; a partir do quarto ficam atrás de "Mostrar mais" */
    itens?: string[];
    tags?: string[];
  }[];
  formacao: { curso: string; sigla: string; instituicao: string; periodo: string; tags?: string[] }[];
  /** a seção só aparece quando houver ao menos um */
  premios: { vezes?: number; titulo: string; instituicao: string; descricao?: string; itens?: string[]; link?: string }[];
  /** aparece no currículo quando preenchido */
  idiomas: { idioma: string; nivel: string }[];
};

export type Disciplina = {
  nome: Texto;
  horas: number;
  /** 'aprovado' quando não informado; 'dispensado' para aproveitamento */
  situacao?: 'aprovado' | 'dispensado';
  /** aparece no ícone de informação */
  ementa?: Texto;
};

export type Academico = {
  /** com true, a página só mostra as disciplinas no `npm run dev` */
  rascunho: boolean;
  /** 'AAAA-MM' */
  inicio: string;
  fim: string;
  /** um item por período letivo, na ordem; sem `periodo` é o quadro de aproveitamentos */
  semestres: { periodo?: string; disciplinas: Disciplina[] }[];
};

/** No videos.json, textos aceitam um valor único ou { "en": "...", "pt": "..." } */
export type VideoBruto = {
  /** o código do vídeo, o que vem depois de "watch?v=" */
  youtube: string;
  titulo: Texto;
  canal: string;
  categoria: Texto;
  descricao?: Texto;
  rascunho?: boolean;
};

export type Video = { youtube: string; titulo: string; canal: string; categoria: string; descricao?: string; rascunho?: boolean };

/** No filmes.json, um texto pode ser único ou ter uma versão por idioma: { "en": "...", "pt": "..." } */
export type FilmeBruto = Omit<Filme, 'titulo' | 'generos' | 'comentario'> & {
  titulo: Texto;
  generos: string[] | Traduzido<string[]>;
  comentario?: Texto;
};

export type Filme = {
  titulo: string;
  ano: number;
  /** 'filme' quando não informado */
  tipo?: 'filme' | 'serie';
  /** em minutos (série: total assistido) */
  duracao?: number;
  /** pôster em public/ (ex.: '/img/filmes/x.jpg') */
  capa?: string;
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
  /** imagem em public/ (ex.: '/img/blog/x.png') */
  capa?: string;
  tags: string[];
  rascunho: boolean;
  /** idioma em que o texto foi escrito */
  idioma: Idioma;
  /** títulos de seção, para o índice "Neste texto" */
  indice: { id: string; titulo: string }[];
  html: string;
};
