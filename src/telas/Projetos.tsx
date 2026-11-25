import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import ListaProjetos from '@/components/projetos/ListaProjetos';
import type { Idioma } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { listarProjetos } from '@content/projetos';

export default function Projetos({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].projetos;
  const projetos = listarProjetos(idioma);
  return (
    <>
      <CabecalhoPagina rotulo={t.rotulo} titulo={t.titulo}>
        {t.chamada}
      </CabecalhoPagina>
      <ListaProjetos projetos={projetos} />
      <Faixa tema="accent" indice={projetos.length + 1}>
        <div className="wrap moregh">
          <span><b>{t.maisTitulo}</b> {t.mais}</span>
          <a className="btn" href="https://github.com/ppmferreira" target="_blank" rel="noopener">
            github.com/ppmferreira<span className="sr">{t.novaAba}</span>
          </a>
        </div>
      </Faixa>
    </>
  );
}
