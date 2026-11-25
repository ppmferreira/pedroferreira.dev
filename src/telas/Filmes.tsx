import CatalogoFilmes from '@/components/filmes/CatalogoFilmes';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import { listarFilmes } from '@/lib/conteudo';
import type { Idioma } from '@/lib/i18n';
import { textos } from '@/lib/textos';

export default function Filmes({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].filmes;
  return (
    <>
      <CabecalhoPagina rotulo={t.rotulo} titulo={t.titulo}>
        {t.chamada}
      </CabecalhoPagina>
      <Faixa tema="light" indice={1}>
        <div className="wrap largo">
          <CatalogoFilmes filmes={listarFilmes(idioma)} />
        </div>
      </Faixa>
    </>
  );
}
