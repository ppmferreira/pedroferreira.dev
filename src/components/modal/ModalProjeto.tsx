'use client';

import { useEffect, useRef, useState } from 'react';
import { Fechar, GitHub } from '../ui/Icones';
import Arquitetura from './Arquitetura';
import Explorador from './Explorador';
import VisaoGeral from './VisaoGeral';
import type { Projeto } from '@/lib/tipos';

/** Para criar uma aba nova, acrescente um item aqui. */
const ABAS = [
  { id: 'visao', nome: 'Visão geral', montar: (p: Projeto) => <VisaoGeral projeto={p} /> },
  { id: 'arquitetura', nome: 'Arquitetura', montar: (p: Projeto) => p.arquitetura && <Arquitetura arquitetura={p.arquitetura} /> },
  { id: 'pastas', nome: 'Pastas', montar: (p: Projeto) => p.pastas && <Explorador pastas={p.pastas} /> },
];

type Props = {
  projetos: Projeto[];
  aberto: string | null;
  aoTrocar: (id: string) => void;
  aoFechar: () => void;
};

function Conteudo({ projetos, indice, aoTrocar, aoFechar }: Omit<Props, 'aberto'> & { indice: number }) {
  const p = projetos[indice];
  const abas = ABAS.filter((a) => a.id === 'visao' || (a.id === 'arquitetura' ? p.arquitetura : p.pastas));
  const [aba, setAba] = useState(0);
  const [copiado, setCopiado] = useState(false);
  const corpo = useRef<HTMLDivElement>(null);
  const botoes = useRef<(HTMLButtonElement | null)[]>([]);

  // ao trocar de projeto, volta para a primeira aba
  useEffect(() => {
    setAba(0);
    setCopiado(false);
  }, [p.id]);
  useEffect(() => {
    corpo.current?.scrollTo(0, 0);
  }, [p.id, aba]);

  const atual = abas[Math.min(aba, abas.length - 1)];
  const vizinho = (passo: number) => projetos[(indice + passo + projetos.length) % projetos.length];

  function teclas(e: React.KeyboardEvent) {
    const passo = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key];
    if (!passo) return;
    e.preventDefault();
    const novo = (aba + passo + abas.length) % abas.length;
    setAba(novo);
    botoes.current[novo]?.focus();
  }

  async function copiarLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      window.prompt('Copie o link:', window.location.href);
    }
  }

  return (
    <>
      <aside className="mside">
        <div>
          <h2 id="modal-title">{p.titulo}</h2>
          <p className="kind">{p.categoria}</p>
          {p.periodo && <p className="period">{p.periodo}</p>}
        </div>
        <div className="mtabs" role="tablist" aria-label="Detalhes do projeto" onKeyDown={teclas}>
          {abas.map((a, i) => (
            <button
              key={a.id} type="button" role="tab" id={`aba-${a.id}`} aria-controls="painel"
              aria-selected={a.id === atual.id} tabIndex={a.id === atual.id ? 0 : -1}
              ref={(el) => { botoes.current[i] = el; }} onClick={() => setAba(i)}
            >
              {a.nome}
            </button>
          ))}
        </div>
        <div className="mtags">{p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
        <div className="mlinks">
          {p.github && <a className="btn primary" href={p.github} target="_blank" rel="noopener"><GitHub />Ver no GitHub</a>}
          <button className="btn" type="button" onClick={copiarLink}>{copiado ? 'Link copiado' : 'Copiar link do projeto'}</button>
        </div>
      </aside>

      <div className="mmain">
        <div className="mbar">
          <h3>{atual.nome}</h3>
          <button className="icon" type="button" aria-label="Fechar" onClick={aoFechar}><Fechar /></button>
        </div>
        <div className="mbody" ref={corpo}>
          <div role="tabpanel" id="painel" aria-labelledby={`aba-${atual.id}`} key={`${p.id}-${atual.id}`}>
            {atual.montar(p)}
          </div>
        </div>
        <div className="mfoot">
          <button className="btn" type="button" aria-label={`Projeto anterior: ${vizinho(-1).titulo}`} onClick={() => aoTrocar(vizinho(-1).id)}>
            <span>‹ {vizinho(-1).titulo}</span>
          </button>
          <span className="count">{indice + 1} de {projetos.length}</span>
          <button className="btn" type="button" aria-label={`Próximo projeto: ${vizinho(1).titulo}`} onClick={() => aoTrocar(vizinho(1).id)}>
            <span>{vizinho(1).titulo} ›</span>
          </button>
        </div>
      </div>
    </>
  );
}

export default function ModalProjeto({ projetos, aberto, aoTrocar, aoFechar }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const comecouFora = useRef(false);
  const indice = projetos.findIndex((p) => p.id === aberto);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (indice >= 0 && !d.open) d.showModal(); // o navegador devolve o foco ao botão quando fecha
    if (indice < 0 && d.open) d.close();
  }, [indice]);

  function fora(e: React.MouseEvent) {
    const d = ref.current!;
    const r = d.getBoundingClientRect();
    return e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
  }

  return (
    <dialog
      ref={ref} className="modal" aria-labelledby="modal-title"
      onCancel={(e) => { e.preventDefault(); aoFechar(); }}
      onClose={aoFechar}
      onPointerDown={(e) => { comecouFora.current = fora(e); }}
      onClick={(e) => { if (comecouFora.current && fora(e)) aoFechar(); }}
    >
      {indice >= 0 && <Conteudo projetos={projetos} indice={indice} aoTrocar={aoTrocar} aoFechar={aoFechar} />}
    </dialog>
  );
}
