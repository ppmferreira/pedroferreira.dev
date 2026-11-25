import type { Metadata } from 'next';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import ListaProjetos from '@/components/projetos/ListaProjetos';
import { projetos } from '@content/projetos';

export const metadata: Metadata = {
  title: 'Projetos',
  description: 'Projetos de dados, IA, saúde digital e bioinformática de Pedro Ferreira.',
};

export default function Projetos() {
  return (
    <>
      <CabecalhoPagina rotulo="Projetos" titulo="O que já construí">
        De um estudo de caso em saúde digital à análise de inspeções sanitárias, passando por bioinformática e automação com IA.
      </CabecalhoPagina>
      <ListaProjetos projetos={projetos} />
      <Faixa tema="accent" indice={projetos.length + 1}>
        <div className="wrap moregh">
          <span><b>Tem mais no GitHub.</b> Ferramentas, editores, bots e utilitários de dados.</span>
          <a className="btn" href="https://github.com/ppmferreira" target="_blank" rel="noopener">
            github.com/ppmferreira<span className="sr"> (abre em nova aba)</span>
          </a>
        </div>
      </Faixa>
    </>
  );
}
