/** Posição do cursor, compartilhada entre o fundo e a foto. */
export const ponteiro = { x: -9999, y: -9999, on: false, olharX: 0, olharY: 0 };

let usuarios = 0;

function mover(e: PointerEvent) {
  ponteiro.x = e.clientX;
  ponteiro.y = e.clientY;
  ponteiro.on = true;
  ponteiro.olharX = (e.clientX / window.innerWidth - 0.5) * 2;
  ponteiro.olharY = (e.clientY / window.innerHeight - 0.5) * 2;
}
function soltar(e: PointerEvent) {
  if (e.pointerType === 'touch') ponteiro.on = false;
}
function sair() {
  ponteiro.on = false;
  ponteiro.olharX = 0;
  ponteiro.olharY = 0;
}

/** Liga os ouvintes enquanto houver alguém usando; devolve a função que desliga. */
export function observarPonteiro() {
  if (usuarios++ === 0) {
    window.addEventListener('pointermove', mover, { passive: true });
    window.addEventListener('pointerdown', mover, { passive: true });
    window.addEventListener('pointerup', soltar);
    document.addEventListener('mouseleave', sair);
  }
  return () => {
    if (--usuarios === 0) {
      window.removeEventListener('pointermove', mover);
      window.removeEventListener('pointerdown', mover);
      window.removeEventListener('pointerup', soltar);
      document.removeEventListener('mouseleave', sair);
    }
  };
}

export const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
