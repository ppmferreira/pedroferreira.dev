'use client';

import { useEffect, useRef, useState } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';
import { Fechar } from '../ui/Icones';
import type { Video } from '@/lib/tipos';

/** O player do YouTube, com um indicador enquanto carrega. O domínio "nocookie" não rastreia quem só visita a página. */
function Player({ video }: { video: Video }) {
  const { idioma, t } = useIdioma();
  const [carregado, setCarregado] = useState(false);

  return (
    <div className="player">
      {!carregado && <span className="girando" role="status" aria-label={t.videos.carregando} />}
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0&hl=${idioma}`}
        title={video.titulo}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        // o YouTube recusa o player quando não sabe de que site veio o pedido
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className={carregado ? 'pronto' : undefined}
        onLoad={() => setCarregado(true)}
      />
    </div>
  );
}

export default function ModalVideo({ video, aoFechar }: { video: Video | null; aoFechar: () => void }) {
  const { t } = useIdioma();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (video && !d.open) d.showModal(); // o navegador devolve o foco ao cartão quando fecha
    if (!video && d.open) d.close();
  }, [video]);

  return (
    <dialog
      ref={ref} className="modal-video" aria-label={video?.titulo}
      onCancel={(e) => { e.preventDefault(); aoFechar(); }}
      onClose={aoFechar}
      // a caixa cobre a janela inteira: um clique no próprio dialog foi no fundo escuro
      onClick={(e) => { if (e.target === e.currentTarget) aoFechar(); }}
    >
      {/* sem o player, o vídeo para ao fechar */}
      {video && (
        <div className="caixa">
          <button className="fechar" type="button" aria-label={t.modal.fechar} onClick={aoFechar}><Fechar /></button>
          <Player key={video.youtube} video={video} />
        </div>
      )}
    </dialog>
  );
}
