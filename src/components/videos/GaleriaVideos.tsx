'use client';

import { useState } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';
import { Play } from '../ui/Icones';
import type { Video } from '@/lib/tipos';

export default function GaleriaVideos({ videos }: { videos: Video[] }) {
  const { t } = useIdioma();
  const categorias = [...new Set(videos.map((v) => v.categoria))];
  const [categoria, setCategoria] = useState(categorias[0]);

  if (!videos.length) return <p className="vazio">{t.videos.vazio}</p>;

  return (
    <div className="galeria">
      <div className="abas" role="group" aria-label={t.videos.categorias}>
        {categorias.map((c) => (
          <button type="button" key={c} aria-pressed={categoria === c} onClick={() => setCategoria(c)}>{c}</button>
        ))}
      </div>
      <ul>
        {videos.filter((v) => v.categoria === categoria).map((v) => {
          const corpo = (
            <>
              <span className="miniatura">
                {v.youtube ? <img src={`https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`} alt="" loading="lazy" /> : <Play />}
              </span>
              <span className="corpo">
                <h2>{v.titulo}{v.rascunho && <span className="rascunho">{t.blog.rascunho}</span>}</h2>
                {v.descricao && <p>{v.descricao}</p>}
                <span className="canal"><Play />{v.canal}</span>
              </span>
            </>
          );
          return (
            <li key={v.youtube || v.titulo}>
              {v.youtube ? (
                <a href={`https://www.youtube.com/watch?v=${v.youtube}`} target="_blank" rel="noopener">
                  {corpo}<span className="sr">{t.projetos.novaAba}</span>
                </a>
              ) : (
                <div>{corpo}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
