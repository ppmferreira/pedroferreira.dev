'use client';

import { useState } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';
import Cartoes from './Cartoes';
import type { Bloco, Projeto } from '@/lib/tipos';

/** Diagrama em que cada bloco é um botão; o painel abaixo explica o bloco escolhido. */
export default function Arquitetura({ arquitetura: a }: { arquitetura: NonNullable<Projeto['arquitetura']> }) {
  const { t: textos } = useIdioma();
  const [escolhido, setEscolhido] = useState<Bloco>(a.trilhas[0].etapas[0][0]);

  return (
    <>
      <p className="hint">{textos.modal.dica}</p>
      <div className={a.trilhas.length > 1 ? 'lanes' : undefined}>
        {a.trilhas.map((t, i) => (
          <div key={t.nome ?? i}>
            {t.nome && <h4>{t.nome}</h4>}
            <ol className="flow">
              {t.etapas.map((etapa, j) => (
                <li key={j}>
                  {etapa.map((bloco) => (
                    <button type="button" className="node" key={bloco[0]} aria-pressed={bloco === escolhido} onClick={() => setEscolhido(bloco)}>
                      <b>{bloco[0]}</b>
                      <span>{bloco[1]}</span>
                    </button>
                  ))}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      {a.notas && <Cartoes itens={a.notas} />}
      <div className="detail" aria-live="polite">
        <b>{escolhido[0]}</b>
        <p>{escolhido[2]}</p>
      </div>
    </>
  );
}
