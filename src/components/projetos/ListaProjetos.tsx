'use client';

import { useCallback, useEffect, useState } from 'react';
import ModalProjeto from '../modal/ModalProjeto';
import CardProjeto from './CardProjeto';
import type { Projeto } from '@/lib/tipos';

const PREFIXO = '#project-';

/** Lista os projetos e controla qual está aberto. Cada um tem link direto: /projects/#project-<id> */
export default function ListaProjetos({ projetos }: { projetos: Projeto[] }) {
  const [aberto, setAberto] = useState<string | null>(null);

  const abrir = useCallback((id: string) => {
    setAberto(id);
    window.history.replaceState(window.history.state, '', PREFIXO + id);
  }, []);

  const fechar = useCallback(() => {
    setAberto(null);
    if (window.location.hash.startsWith(PREFIXO)) {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    }
  }, []);

  useEffect(() => {
    const peloEndereco = () => {
      const { hash } = window.location;
      if (!hash.startsWith(PREFIXO)) return;
      const id = hash.slice(PREFIXO.length);
      if (projetos.some((p) => p.id === id)) setAberto(id);
    };
    peloEndereco();
    window.addEventListener('hashchange', peloEndereco);
    return () => window.removeEventListener('hashchange', peloEndereco);
  }, [projetos]);

  return (
    <>
      {projetos.map((p, i) => (
        <CardProjeto key={p.id} projeto={p} indice={i} aoAbrir={() => abrir(p.id)} />
      ))}
      <ModalProjeto projetos={projetos} aberto={aberto} aoTrocar={abrir} aoFechar={fechar} />
    </>
  );
}
