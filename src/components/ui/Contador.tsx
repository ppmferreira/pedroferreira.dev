'use client';

import { useEffect, useState } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';
import { LOCALE } from '@/lib/i18n';

const DURACAO = 1100;

/** Número que conta de zero até o valor quando a página abre. */
export default function Contador({ valor }: { valor: number }) {
  const { idioma } = useIdioma();
  const [mostrado, setMostrado] = useState(valor);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMostrado(valor);
      return;
    }
    let quadro = 0;
    let inicio: number | undefined;
    const passo = (agora: number) => {
      inicio ??= agora;
      const t = Math.min(Math.max((agora - inicio) / DURACAO, 0), 1);
      setMostrado(Math.round(valor * (1 - (1 - t) ** 3))); // desacelera no fim
      if (t < 1) quadro = requestAnimationFrame(passo);
    };
    setMostrado(0);
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [valor]);

  return <>{mostrado.toLocaleString(LOCALE[idioma])}</>;
}
