'use client';

import { useEffect, useRef } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';
import { observarPonteiro, ponteiro, semMovimento } from '../fundo/motor/ponteiro';

/** Foto com cantos marcados, inclinação 3D e reflexo que acompanham o cursor. */
export default function FotoPerfil() {
  const { t } = useIdioma();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const foto = ref.current;
    if (!foto || semMovimento()) return;
    const desligar = observarPonteiro();
    let x = 0, y = 0, id = 0;
    const quadro = () => {
      x += (ponteiro.olharX - x) * 0.08;
      y += (ponteiro.olharY - y) * 0.08;
      foto.style.setProperty('--ry', `${(x * 9).toFixed(2)}deg`);
      foto.style.setProperty('--rx', `${(-y * 9).toFixed(2)}deg`);
      foto.style.setProperty('--gx', `${(50 + x * 45).toFixed(1)}%`);
      foto.style.setProperty('--gy', `${(35 + y * 45).toFixed(1)}%`);
      id = requestAnimationFrame(quadro);
    };
    id = requestAnimationFrame(quadro);
    return () => {
      cancelAnimationFrame(id);
      desligar();
    };
  }, []);

  return (
    <figure className="photo" ref={ref}>
      <img src="/img/perfil/pedro.jpg" alt={t.foto} width={640} height={640} fetchPriority="high" />
      <i className="tl" /><i className="tr" /><i className="bl" /><i className="br" />
    </figure>
  );
}
