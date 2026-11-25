'use client';

import { useEffect, useRef } from 'react';
import { criarCena } from './motor/cena';
import type { Tema } from './motor/config';
import { registrar } from './motor/laco';
import { observarPonteiro, semMovimento } from './motor/ponteiro';

export default function FundoAnimado({ variante, tema }: { variante: number; tema: Tema }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const faixa = canvas?.parentElement;
    if (!canvas || !faixa) return;
    const cena = criarCena(faixa, canvas, variante, tema);
    const parado = semMovimento(); // sem movimento: a cena fica num quadro parado

    const medir = () => {
      cena.medir();
      if (parado) cena.desenhar(0, 0, 0);
    };
    medir();

    const tamanho = new ResizeObserver(medir);
    tamanho.observe(faixa);
    const visao = new IntersectionObserver((e) => (cena.visivel = e[e.length - 1].isIntersecting));
    visao.observe(faixa);

    const desligarPonteiro = parado ? undefined : observarPonteiro();
    const sair = parado ? undefined : registrar(cena);

    return () => {
      tamanho.disconnect();
      visao.disconnect();
      desligarPonteiro?.();
      sair?.();
    };
  }, [variante, tema]);

  return <canvas ref={ref} className="scene" aria-hidden="true" />;
}
