/** Ajustes de quantidade, força e cores do fundo. É aqui que se calibra o efeito. */
export const CONFIG = {
  maxParticulas: 220,
  areaPorDesenho: 85000, // área (px²) por molécula/gráfico: menor = mais
  maxDesenhos: 10,
  alcance: 190, // alcance do cursor
  forcaPonto: 0.52,
  forcaLinha: 0.22,
  forcaDesenho: 0.5,
  forcaCursor: 0.55,
  coluna: 940, // largura da coluna de texto, onde o fundo suaviza
};

export type Tipo = 'molecula' | 'barras' | 'serie' | 'dispersao';

export type Variante = { tipos: Tipo[]; densidade: number; ligacao: number; direcao: [number, number] };

/** Cada seção usa uma variante: muda a mistura e a direção do movimento. */
export const VARIANTES: Variante[] = [
  { tipos: ['molecula', 'barras', 'molecula', 'dispersao', 'molecula', 'serie'], densidade: 6000, ligacao: 100, direcao: [0, 0] },
  { tipos: ['barras', 'serie', 'dispersao'], densidade: 7000, ligacao: 90, direcao: [0.22, 0] },
  { tipos: ['molecula'], densidade: 6500, ligacao: 118, direcao: [0, -0.18] },
  { tipos: ['dispersao', 'molecula', 'serie', 'molecula'], densidade: 7500, ligacao: 105, direcao: [-0.2, 0.05] },
];

/** Cores fixas por tipo de faixa. */
export const TEMAS = {
  dark: { base: '255,255,255', destaque: '255,106,19' },
  light: { base: '10,10,10', destaque: '234,88,12' },
  accent: { base: '10,10,10', destaque: '255,255,255' },
};

export type Tema = keyof typeof TEMAS;
