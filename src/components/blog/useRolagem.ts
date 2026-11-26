import { useEffect } from 'react';

/** Chama `atualizar` ao abrir a página, ao rolar e ao mudar o tamanho da janela, no máximo uma vez por quadro. */
export function useRolagem(atualizar: () => void) {
  useEffect(() => {
    let quadro = 0;
    const agendar = () => {
      quadro ||= requestAnimationFrame(() => {
        quadro = 0;
        atualizar();
      });
    };
    atualizar();
    addEventListener('scroll', agendar, { passive: true });
    addEventListener('resize', agendar);
    return () => {
      cancelAnimationFrame(quadro);
      removeEventListener('scroll', agendar);
      removeEventListener('resize', agendar);
    };
  }, [atualizar]);
}
