'use client';

import { useIdioma } from '../layout/ProvedorIdioma';
import { GitHub, Info } from '../ui/Icones';
import type { Projeto } from '@/lib/tipos';

type Props = { projeto: Projeto; aoAbrir: () => void };

export default function CardProjeto({ projeto: p, aoAbrir }: Props) {
  const { t } = useIdioma();
  return (
    <article className="project">
      <div className="win" aria-hidden="true">
        <div className="bar"><i /><i /><i /></div>
        {p.imagem ? (
          <img className="body" src={p.imagem} alt="" loading="lazy" />
        ) : (
          <div className="body"><b>{p.janela.destaque}</b><span>{p.janela.legenda}</span></div>
        )}
      </div>
      <div className="info">
        <h2>{p.titulo}</h2>
        <p className="kind">{p.categoria}{p.periodo && ` · ${p.periodo}`}</p>
        <div className="tags">{p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
        <p className="desc">{p.resumo}</p>
        <div className="actions">
          {p.github && (
            <a className="btn" href={p.github} target="_blank" rel="noopener">
              <GitHub />{t.projetos.codigo}<span className="sr">{t.projetos.novaAba}</span>
            </a>
          )}
          <button className="btn primary" type="button" aria-haspopup="dialog" onClick={aoAbrir}>
            <Info />{t.projetos.verDetalhes}<span className="sr">{t.projetos.de}{p.titulo}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
