import type { Cena } from './cena';

/** Um único laço de animação para todas as cenas da página. */
const cenas = new Set<Cena>();
let quadroId = 0;
let antes = 0;
let rolagemAnterior = 0;

/** Intervalo mínimo entre quadros (ms): cerca de 30 por segundo, em qualquer monitor. */
const INTERVALO = 31;

function quadro(agora: number) {
  quadroId = requestAnimationFrame(quadro);
  // com uma janela aberta por cima, o fundo fica parado
  if (agora - antes < INTERVALO || document.querySelector('dialog[open]')) return;
  const dt = Math.min(3, (agora - antes) / 16.67 || 1);
  antes = agora;
  const y = window.scrollY, rolagem = y - rolagemAnterior;
  rolagemAnterior = y;
  cenas.forEach((s) => s.visivel && s.desenhar(agora, dt, rolagem));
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
