'use client';

import { useState } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';
import { Play, YouTube } from '../ui/Icones';
import ModalVideo from './ModalVideo';
import type { Video } from '@/lib/tipos';

export default function GaleriaVideos({ videos }: { videos: Video[] }) {
  const { t } = useIdioma();
  const [aberto, setAberto] = useState<Video | null>(null);

  if (!videos.length) return <p className="vazio">{t.videos.vazio}</p>;

  function abrir(e: React.MouseEvent, video: Video) {
    // com Ctrl, Shift ou o botão do meio, o link abre o vídeo no YouTube, em outra aba
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setAberto(video);
  }

  return (
    <>
      <ul>
        {videos.map((v) => {
          const corpo = (
            <>
              <span className="miniatura">
                {v.youtube ? <img src={`https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`} alt="" loading="lazy" /> : <Play />}
              </span>
              <span className="corpo">
                <h2>{v.titulo}{v.rascunho && <span className="rascunho">{t.blog.rascunho}</span>}</h2>
                {v.descricao && <p>{v.descricao}</p>}
                <span className="canal"><YouTube />{v.canal}</span>
              </span>
            </>
          );
          return (
            <li key={v.youtube || v.titulo}>
              {v.youtube ? (
                <a href={`https://www.youtube.com/watch?v=${v.youtube}`} target="_blank" rel="noopener" aria-haspopup="dialog" onClick={(e) => abrir(e, v)}>
                  {corpo}
                </a>
              ) : (
                <div>{corpo}</div>
              )}
            </li>
          );
        })}
      </ul>
      <ModalVideo video={aberto} aoFechar={() => setAberto(null)} />
    </>
  );
}
