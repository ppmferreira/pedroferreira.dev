'use client';

import { useCallback, useRef } from 'react';
import { useRolagem } from './useRolagem';

/** Linha laranja sob o menu: quanto do elemento `alvo` já foi lido. */
export default function ProgressoLeitura({ alvo }: { alvo: string }) {
  const barra = useRef<HTMLDivElement>(null);

  useRolagem(useCallback(() => {
    const texto = document.getElementById(alvo);
    if (!texto || !barra.current) return;
    // rolagem necessária para o fim do texto aparecer; texto que já cabe na tela não mostra a linha
    const total = texto.getBoundingClientRect().bottom + scrollY - innerHeight;
    const parte = total > 0 ? Math.min(scrollY / total, 1) : 0;
    barra.current.style.transform = `scaleX(${parte})`;
  }, [alvo]));

  return <div ref={barra} className="progresso-leitura" aria-hidden="true" />;
}
