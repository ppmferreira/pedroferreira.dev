import type { Metadata } from 'next';
import CatalogoFilmes from '@/components/filmes/CatalogoFilmes';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import { listarFilmes } from '@/lib/conteudo';

export const metadata: Metadata = { title: 'Filmes', description: 'Catálogo de filmes de Pedro Ferreira.' };

export default function Filmes() {
  return (
    <>
      <CabecalhoPagina rotulo="Filmes" titulo="O que já assisti">
        Meu catálogo, com nota e comentário.
      </CabecalhoPagina>
      <Faixa tema="light" indice={1}>
        <div className="wrap">
          <CatalogoFilmes filmes={listarFilmes()} />
        </div>
      </Faixa>
    </>
  );
}
