'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const semBarraFinal = (endereco: string) => endereco.replace(/\/+$/, '');

/** Linha laranja sob o menu: começa no clique em um link do site e termina quando a página nova aparece. */
export default function BarraCarregando() {
  const endereco = usePathname();
  const [estado, setEstado] = useState<'parada' | 'indo' | 'pronta'>('parada');

  useEffect(() => {
    setEstado((e) => (e === 'indo' ? 'pronta' : e));
  }, [endereco]);

  // se a navegação não acontecer, a linha não fica presa na tela
  useEffect(() => {
    if (estado !== 'indo') return;
    const limite = setTimeout(() => setEstado('parada'), 8000);
    return () => clearTimeout(limite);
  }, [estado]);

  useEffect(() => {
    function aoClicar(e: MouseEvent) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.('a[href]');
      if (!(link instanceof HTMLAnchorElement) || link.target === '_blank' || link.hasAttribute('download')) return;
      // só outra página deste site; âncoras da mesma página não carregam nada
      if (link.origin !== location.origin || semBarraFinal(link.pathname) === semBarraFinal(location.pathname)) return;
      setEstado('indo');
    }
    // na fase de captura, antes de o Next tratar o clique
    document.addEventListener('click', aoClicar, true);
    return () => document.removeEventListener('click', aoClicar, true);
  }, []);

  return <div className={`carregando ${estado}`} aria-hidden="true" />;
}
