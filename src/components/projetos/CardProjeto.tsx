'use client';

import Faixa from '../layout/Faixa';
import { useIdioma } from '../layout/ProvedorIdioma';
import { GitHub } from '../ui/Icones';
import type { Projeto } from '@/lib/tipos';

type Props = { projeto: Projeto; indice: number; aoAbrir: () => void };

export default function CardProjeto({ projeto: p, indice, aoAbrir }: Props) {
  const { t } = useIdioma();
  return (
    <Faixa tema={indice % 2 ? 'dark' : 'light'} indice={indice + 1}>
      <div className="wrap">
        <article className="project">
          <div className="win" aria-hidden="true">
            <div className="bar"><i /><i /><i /><span>{p.janela.arquivo}</span></div>
            <div className="body"><b>{p.janela.destaque}</b><span>{p.janela.legenda}</span></div>
          </div>
          <div>
            <h2>{p.titulo}</h2>
            <p className="kind">{p.categoria}</p>
            {p.periodo && <p className="period">{p.periodo}</p>}
            <div className="tags">{p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            <p className="desc">{p.resumo}</p>
            <div className="actions">
              <button className="btn primary" type="button" aria-haspopup="dialog" onClick={aoAbrir}>
                {t.projetos.verDetalhes}<span className="sr">{t.projetos.de}{p.titulo}</span>
              </button>
              {p.github && (
                <a className="btn" href={p.github} target="_blank" rel="noopener">
                  <GitHub />{t.projetos.codigo}<span className="sr">{t.projetos.novaAba}</span>
                </a>
              )}
            </div>
          </div>
        </article>
      </div>
    </Faixa>
  );
}
