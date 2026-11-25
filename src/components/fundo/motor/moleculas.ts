import { Ctx, ponto, segmento } from './desenho';

/** Moléculas com comprimento de ligação = 1; o tamanho real é definido no desenho. */
type Atomo = { x: number; y: number; l: string };
export type Molecula = { atomos: Atomo[]; ligacoes: [number, number, number][] };

type Montagem = {
  atomo: (x: number, y: number) => number;
  ligacao: (i: number, j: number, ordem?: number) => void;
  anel: (cx: number, cy: number, n: number, inicio: number, aromatico: boolean) => number[];
  A: Atomo[];
};

function molecula(montar: (m: Montagem) => void): Molecula {
  const A: Atomo[] = [];
  const B: [number, number, number][] = [];
  const atomo = (x: number, y: number) => {
    const i = A.findIndex((a) => Math.hypot(a.x - x, a.y - y) < 0.1);
    if (i >= 0) return i;
    A.push({ x, y, l: '' });
    return A.length - 1;
  };
  const ligacao = (i: number, j: number, ordem = 1) => {
    if (!B.some((b) => (b[0] === i && b[1] === j) || (b[0] === j && b[1] === i))) B.push([i, j, ordem]);
  };
  const anel = (cx: number, cy: number, n: number, inicio: number, aromatico: boolean) => {
    const r = 1 / (2 * Math.sin(Math.PI / n));
    const ids = Array.from({ length: n }, (_, k) => {
      const a = inicio + (k * 2 * Math.PI) / n;
      return atomo(cx + r * Math.cos(a), cy + r * Math.sin(a));
    });
    ids.forEach((id, k) => ligacao(id, ids[(k + 1) % n], aromatico && k % 2 === 0 ? 2 : 1));
    return ids;
  };
  montar({ atomo, ligacao, anel, A });
  const mx = A.reduce((s, a) => s + a.x / A.length, 0);
  const my = A.reduce((s, a) => s + a.y / A.length, 0);
  A.forEach((a) => {
    a.x -= mx;
    a.y -= my;
  });
  return { atomos: A, ligacoes: B };
}

const CIMA = -Math.PI / 2;
const R3 = Math.sqrt(3);

export const MOLECULAS: Molecula[] = [
  molecula(({ atomo, ligacao, anel, A }) => {
    // fenol
    const r = anel(0, 0, 6, CIMA, true);
    const o = atomo(0, -2);
    ligacao(r[0], o);
    A[o].l = 'OH';
  }),
  molecula(({ anel }) => {
    // naftaleno
    anel(0, 0, 6, CIMA, true);
    anel(R3, 0, 6, CIMA, true);
  }),
  molecula(({ atomo, ligacao, anel, A }) => {
    // esqueleto no estilo da cafeína
    const r = anel(0, 0, 6, CIMA, false);
    const p = anel(R3 / 2 + 0.688, 0, 5, 0, false);
    const o1 = atomo(0, -2);
    const o2 = atomo(-R3, 1);
    ligacao(r[0], o1, 2);
    ligacao(r[4], o2, 2);
    A[o1].l = 'O';
    A[o2].l = 'O';
    [r[5], r[3], p[1], p[4]].forEach((i) => (A[i].l = 'N'));
  }),
  molecula(({ atomo, ligacao, A }) => {
    // cadeia curta
    const a = atomo(0, 0), b = atomo(0.866, -0.5), c = atomo(1.732, 0), d = atomo(2.598, -0.5), o = atomo(1.732, 1);
    ligacao(a, b);
    ligacao(b, c);
    ligacao(c, d);
    ligacao(c, o, 2);
    A[a].l = 'N';
    A[o].l = 'O';
    A[d].l = 'OH';
  }),
];

export function desenharMolecula(
  c: Ctx,
  g: { x: number; y: number; rot: number; mol: Molecula },
  tamanho: number,
  fonte: string,
) {
  const cos = Math.cos(g.rot), sin = Math.sin(g.rot);
  const P = g.mol.atomos.map((a) => ({
    x: g.x + (a.x * cos - a.y * sin) * tamanho,
    y: g.y + (a.x * sin + a.y * cos) * tamanho,
    l: a.l,
  }));
  g.mol.ligacoes.forEach(([i, j, ordem]) => {
    const a = P[i], z = P[j];
    const dx = z.x - a.x, dy = z.y - a.y, d = Math.hypot(dx, dy) || 1;
    const ux = dx / d, uy = dy / d, ta = a.l ? 8 : 0, tz = z.l ? 8 : 0;
    const x1 = a.x + ux * ta, y1 = a.y + uy * ta, x2 = z.x - ux * tz, y2 = z.y - uy * tz;
    segmento(c, x1, y1, x2, y2);
    if (ordem === 2) {
      let ox = -uy * 3.5, oy = ux * 3.5;
      if ((g.x - a.x) * ox + (g.y - a.y) * oy < 0) {
        ox = -ox;
        oy = -oy;
      }
      segmento(c, x1 + ox + ux * 3, y1 + oy + uy * 3, x2 + ox - ux * 3, y2 + oy - uy * 3);
    }
  });
  c.font = `600 10px ${fonte}`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  P.forEach((a) => (a.l ? c.fillText(a.l, a.x, a.y) : ponto(c, a.x, a.y, 1.7)));
}
