import { Play, YouTube } from '../ui/Icones';
import type { Idioma } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import type { Video } from '@/lib/tipos';

export default function GaleriaVideos({ idioma, videos }: { idioma: Idioma; videos: Video[] }) {
  const t = textos[idioma];

  if (!videos.length) return <p className="vazio">{t.videos.vazio}</p>;

  return (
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
  );
}
