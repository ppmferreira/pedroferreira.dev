'use client';

import { useMemo, useState } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';
import { Arquivo, Pasta } from '../ui/Icones';
import { lerArvore, No } from '@/lib/arvore';

function Itens({ nos, nivel, tudo }: { nos: No[]; nivel: number; tudo: boolean | null }) {
  return (
    <ul className="files">
      {nos.map((n) => {
        const ePasta = n.nome.endsWith('/') || n.filhos.length > 0;
        const rotulo = (
          <>
            {ePasta ? <Pasta /> : <Arquivo />}
            <span>{n.nome}</span>
            {n.nota && <em>{n.nota}</em>}
          </>
        );
        return (
          <li key={n.nome}>
            {n.filhos.length ? (
              // a raiz continua aberta mesmo ao recolher tudo
              <details open={nivel === 0 || (tudo ?? nivel < 2)}>
                <summary>{rotulo}</summary>
                <Itens nos={n.filhos} nivel={nivel + 1} tudo={tudo} />
              </details>
            ) : (
              <div className={ePasta ? 'row dir' : 'row'}>{rotulo}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function Explorador({ pastas }: { pastas: { nota?: string; arvore: string[] } }) {
  const { t } = useIdioma();
  const nos = useMemo(() => lerArvore(pastas.arvore), [pastas]);
  // "versao" recria a árvore, para os botões valerem mesmo depois de cliques manuais
  const [estado, setEstado] = useState<{ tudo: boolean | null; versao: number }>({ tudo: null, versao: 0 });
  const aplicar = (tudo: boolean) => setEstado((e) => ({ tudo, versao: e.versao + 1 }));

  return (
    <>
      {pastas.nota && <p className="note">{pastas.nota}</p>}
      <div className="explorer">
        <div className="bar">
          <button type="button" onClick={() => aplicar(true)}>{t.modal.expandir}</button>
          <button type="button" onClick={() => aplicar(false)}>{t.modal.recolher}</button>
        </div>
        <Itens key={estado.versao} nos={nos} nivel={0} tudo={estado.tudo} />
      </div>
    </>
  );
}
