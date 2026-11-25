import type { Cena } from './cena';

/** Um único laço de animação para todas as cenas da página. */
const cenas = new Set<Cena>();
let quadroId = 0;
let antes = 0;
let rolagemAnterior = 0;

function quadro(agora: number) {
  const dt = Math.min(2, (agora - antes) / 16.67 || 1);
  antes = agora;
  const y = window.scrollY, rolagem = y - rolagemAnterior;
  rolagemAnterior = y;
  cenas.forEach((s) => s.visivel && s.desenhar(agora, dt, rolagem));
  quadroId = requestAnimationFrame(quadro);
}

function clique(e: PointerEvent) {
  cenas.forEach((s) => s.visivel && s.empurrar(e.clientX, e.clientY));
}

export function registrar(cena: Cena) {
  cenas.add(cena);
  if (cenas.size === 1) {
    antes = performance.now();
    rolagemAnterior = window.scrollY;
    window.addEventListener('pointerdown', clique, { passive: true });
    quadroId = requestAnimationFrame(quadro);
  }
  return () => {
    cenas.delete(cena);
    if (cenas.size === 0) {
      cancelAnimationFrame(quadroId);
      window.removeEventListener('pointerdown', clique);
    }
  };
}
