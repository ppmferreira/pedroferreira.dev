import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import GaleriaVideos from '@/components/videos/GaleriaVideos';
import { listarVideos } from '@/lib/conteudo';
import type { Idioma } from '@/lib/i18n';
import { textos } from '@/lib/textos';

export default function Videos({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].videos;
  return (
    <>
      <CabecalhoPagina rotulo={t.rotulo} titulo={t.titulo}>
        {t.chamada}
      </CabecalhoPagina>
      <Faixa tema="light" indice={1}>
        <div className="wrap">
          <GaleriaVideos videos={listarVideos(idioma)} />
        </div>
      </Faixa>
    </>
  );
}
