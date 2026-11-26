import { CONFIG as cfg, TEMAS, Tema, Tipo, VARIANTES } from './config';
import { ponto, segmento } from './desenho';
import { desenharGrafico } from './graficos';
import { desenharMolecula, MOLECULAS, Molecula } from './moleculas';
import { ponteiro } from './ponteiro';

type Corpo = { x: number; y: number; bx: number; by: number; px: number; py: number; z: number };
type Desenho = Corpo & { tipo: Tipo; mol: Molecula; rot: number; vr: number; semente: number };

/** Quantos tons diferentes as ligações entre partículas podem ter. */
const TONS = 5;

const rgba = (rgb: string, a: number) => `rgba(${rgb},${Math.max(0, Math.min(1, a)).toFixed(3)})`;

export type Cena = {
  visivel: boolean;
  medir: () => void;
  empurrar: (clientX: number, clientY: number) => void;
  desenhar: (agora: number, dt: number, rolagem: number) => void;
};

/** Uma cena por seção: partículas e desenhos próprios, presos à faixa. */
export function criarCena(faixa: HTMLElement, canvas: HTMLCanvasElement, indice: number, tema: Tema): Cena {
  const c = canvas.getContext('2d')!;
  const V = VARIANTES[indice % VARIANTES.length];
  const T = TEMAS[tema];
  const fonte = getComputedStyle(document.documentElement).getPropertyValue('--mono').trim() || 'monospace';
  let W = 0, H = 0, dpr = 1;
  let pontos: Corpo[] = [];
  let desenhos: Desenho[] = [];

  // suaviza o fundo atrás do texto
  const calma = (x: number) => (W <= 700 ? 0.6 : Math.abs(x - W / 2) < cfg.coluna / 2 ? 0.65 : 1);

  function corpo(x: number, y: number, velocidade: number): Corpo {
    const a = Math.random() * 6.2832, v = velocidade * (0.4 + Math.random() * 0.8), z = 0.35 + Math.random() * 0.65;
    return { x, y, bx: Math.cos(a) * v + V.direcao[0] * z, by: Math.sin(a) * v + V.direcao[1] * z, px: 0, py: 0, z };
  }

  function povoar() {
    const n = Math.min(cfg.maxParticulas, Math.round((W * H) / V.densidade));
    pontos = Array.from({ length: n }, () => corpo(Math.random() * W, Math.random() * H, 0.12));

    // desenhos espalhados em células, para não amontoar
    const g = Math.max(2, Math.min(cfg.maxDesenhos, Math.round((W * H) / (W <= 700 ? 110000 : cfg.areaPorDesenho))));
    const colunas = Math.max(2, Math.round(Math.sqrt((g * W) / H)));
    const linhas = Math.ceil(g / colunas);
    desenhos = Array.from({ length: g }, (_, i) => ({
      ...corpo(
        ((i % colunas) + 0.25 + Math.random() * 0.5) * (W / colunas),
        (Math.floor(i / colunas) + 0.25 + Math.random() * 0.5) * (H / linhas),
        0.09,
      ),
      tipo: V.tipos[i % V.tipos.length],
      mol: MOLECULAS[(i + indice) % MOLECULAS.length],
      rot: Math.random() * 6.28,
      vr: (Math.random() < 0.5 ? -1 : 1) * (0.0015 + Math.random() * 0.0025),
      semente: Math.random() * 100,
    }));
  }

  function rede(mx: number, my: number, dt: number, rolagem: number) {
    const L = V.ligacao;
    for (const p of pontos) {
      p.x += (p.bx + p.px) * dt;
      p.y += (p.by + p.py) * dt - rolagem * 0.08 * p.z; // paralaxe na rolagem
      p.px *= 0.94;
      p.py *= 0.94;
      if (p.x < -20 || p.x > W + 20) p.x = ((((p.x + 20) % (W + 40)) + (W + 40)) % (W + 40)) - 20;
      if (p.y < -20 || p.y > H + 20) p.y = ((((p.y + 20) % (H + 40)) + (H + 40)) % (H + 40)) - 20;
    }
    c.lineWidth = 0.8;
    // as ligações são juntadas em poucos tons e desenhadas de uma vez, o que é bem mais leve
    const tons = Array.from({ length: TONS }, () => new Path2D());
    for (let i = 0; i < pontos.length; i++) {
      const p = pontos[i];
      for (let j = i + 1; j < pontos.length; j++) {
        const q = pontos[j], dx = p.x - q.x, dy = p.y - q.y;
        if (dx > L || dx < -L || dy > L || dy < -L) continue;
        const d = Math.hypot(dx, dy);
        if (d < L) {
          const forca = (1 - d / L) * calma((p.x + q.x) / 2);
          const tom = tons[Math.min(TONS - 1, Math.floor(forca * TONS))];
          tom.moveTo(p.x, p.y);
          tom.lineTo(q.x, q.y);
        }
      }
      let perto = 0;
      if (ponteiro.on) {
        const cd = Math.hypot(p.x - mx, p.y - my);
        if (cd < cfg.alcance) {
          perto = 1 - cd / cfg.alcance;
          c.strokeStyle = rgba(T.destaque, perto * cfg.forcaCursor);
          segmento(c, mx, my, p.x, p.y);
        }
      }
      c.fillStyle = rgba(perto > 0.15 ? T.destaque : T.base, cfg.forcaPonto * (0.5 + p.z * 0.5) * calma(p.x) + perto * 0.4);
      ponto(c, p.x, p.y, 0.8 + p.z + perto * 0.8);
    }
    tons.forEach((tom, i) => {
      c.strokeStyle = rgba(T.base, ((i + 0.5) / TONS) * cfg.forcaLinha);
      c.stroke(tom);
    });
  }

  function figuras(mx: number, my: number, agora: number, dt: number) {
    desenhos.forEach((g, i) => {
      // afasta uns dos outros
      for (let j = i + 1; j < desenhos.length; j++) {
        const h = desenhos[j], ex = g.x - h.x, ey = g.y - h.y, ed = Math.hypot(ex, ey);
        if (ed > 0.1 && ed < 140) {
          const f = (1 - ed / 140) * 0.05 * dt;
          g.px += (ex / ed) * f; g.py += (ey / ed) * f;
          h.px -= (ex / ed) * f; h.py -= (ey / ed) * f;
        }
      }
      g.x += (g.bx + g.px) * dt;
      g.y += (g.by + g.py) * dt;
      g.px *= 0.95;
      g.py *= 0.95;
      // quica nas bordas: nada fica cortado na divisa da seção
      const bx = Math.min(60, W / 4), by = Math.min(52, H / 3);
      if (g.x < bx) { g.x = bx; g.bx = Math.abs(g.bx); } else if (g.x > W - bx) { g.x = W - bx; g.bx = -Math.abs(g.bx); }
      if (g.y < by) { g.y = by; g.by = Math.abs(g.by); } else if (g.y > H - by) { g.y = H - by; g.by = -Math.abs(g.by); }

      let perto = 0;
      if (ponteiro.on) {
        const gd = Math.hypot(g.x - mx, g.y - my);
        if (gd < cfg.alcance) perto = 1 - gd / cfg.alcance;
      }
      g.rot += g.vr * dt * (1 + perto * 5);
      const suave = calma(g.x);
      // um em cada três já vem colorido
      c.strokeStyle = c.fillStyle = rgba(
        perto > 0.15 || i % 3 === 0 ? T.destaque : T.base,
        cfg.forcaDesenho * (0.6 + g.z * 0.4) * suave * suave + perto * 0.5,
      );
      c.lineWidth = 1.1;
      const escala = (0.75 + g.z * 0.45) * (1 + perto * 0.18) * (W <= 700 ? 0.8 : 1);
      if (g.tipo === 'molecula') desenharMolecula(c, g, 21 * escala, fonte);
      else desenharGrafico(c, g, agora, escala);
    });
  }

  const cena: Cena = {
    visivel: true,
    medir() {
      const w = faixa.clientWidth, h = faixa.clientHeight;
      if (!w || !h || (w === W && h === H)) return;
      W = w;
      H = h;
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      povoar();
    },
    empurrar(clientX, clientY) {
      const r = canvas.getBoundingClientRect(), x = clientX - r.left, y = clientY - r.top;
      [...pontos, ...desenhos].forEach((p) => {
        const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy);
        if (d > 0.1 && d < 220) {
          const f = (1 - d / 220) * 2.8;
          p.px += (dx / d) * f;
          p.py += (dy / d) * f;
        }
      });
    },
    desenhar(agora, dt, rolagem) {
      const r = canvas.getBoundingClientRect();
      const mx = ponteiro.x - r.left, my = ponteiro.y - r.top;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, W, H);
      rede(mx, my, dt, rolagem);
      figuras(mx, my, agora, dt);
    },
  };
  return cena;
}
