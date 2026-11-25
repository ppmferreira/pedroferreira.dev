import type { Tipo } from './config';
import { Ctx, ponto, segmento } from './desenho';

/** Mini gráficos (barras, série e dispersão) que se mexem sozinhos. */
export function desenharGrafico(
  c: Ctx,
  g: { x: number; y: number; semente: number; tipo: Tipo },
  agora: number,
  k: number,
) {
  const x0 = g.x - 34 * k, y0 = g.y + 23 * k;
  segmento(c, x0, y0, x0 + 68 * k, y0); // eixos
  segmento(c, x0, y0, x0, y0 - 46 * k);

  if (g.tipo === 'barras') {
    c.save();
    c.globalAlpha = 0.65; // área cheia pesa mais que linha
    for (let i = 0; i < 6; i++) {
      const h = (9 + 31 * Math.abs(Math.sin(agora * 0.0007 + g.semente + i * 1.3))) * k;
      c.fillRect(x0 + (5 + i * 10.5) * k, y0 - h, 6 * k, h);
    }
    c.restore();
  } else if (g.tipo === 'serie') {
    let px = 0, py = 0;
    for (let i = 0; i < 10; i++) {
      const x = x0 + (4 + i * 7) * k;
      const y = y0 - (20 + 11 * Math.sin(agora * 0.0011 + i * 0.7 + g.semente) + 7 * Math.sin(i * 1.9 + g.semente)) * k;
      if (i) segmento(c, px, py, x, y);
      ponto(c, x, y, 1.6 * k);
      px = x;
      py = y;
    }
  } else {
    // dispersão com linha de tendência
    for (let i = 0; i < 11; i++) {
      const ruido = Math.sin(g.semente * 7 + i * 12.9) * 8 + Math.sin(agora * 0.0012 + i + g.semente) * 2;
      ponto(c, x0 + (6 + i * 5.8) * k, y0 - (6 + i * 3.4 + ruido) * k, 2 * k);
    }
    c.setLineDash([4, 3]);
    segmento(c, x0 + 4 * k, y0 - 5 * k, x0 + 68 * k, y0 - 42 * k);
    c.setLineDash([]);
  }
}
