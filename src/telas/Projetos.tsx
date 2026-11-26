import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import ListaProjetos from '@/components/projetos/ListaProjetos';
import { GitHub } from '@/components/ui/Icones';
import type { Idioma } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { listarProjetos } from '@content/projetos';

export default function Projetos({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].projetos;
  return (
    // uma coluna só, do cabeçalho ao fim; o fundo animado aparece nas laterais
    <Faixa tema="dark" indice={0}>
      <div className="coluna">
        <CabecalhoPagina rotulo={t.rotulo} titulo={t.titulo} semFundo>
          {t.chamada}
        </CabecalhoPagina>
        <ListaProjetos projetos={listarProjetos(idioma)} />
        <div className="moregh">
          <span><b>{t.maisTitulo}</b> {t.mais}</span>
          <a className="btn" href="https://github.com/ppmferreira" target="_blank" rel="noopener">
            <GitHub />github.com/ppmferreira<span className="sr">{t.novaAba}</span>
          </a>
        </div>
      </div>
    </Faixa>
  );
}
