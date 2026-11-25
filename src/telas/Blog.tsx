import Link from 'next/link';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import { dataPorExtenso, listarPosts } from '@/lib/conteudo';
import { caminho, Idioma, LOCALE } from '@/lib/i18n';
import { textos } from '@/lib/textos';

export default function Blog({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma].blog;
  const posts = listarPosts(idioma);
  return (
    <>
      <CabecalhoPagina rotulo="Blog" titulo={t.titulo}>
        {t.chamada}
      </CabecalhoPagina>
      <Faixa tema="light" indice={1}>
        <div className="wrap">
          {posts.length === 0 ? (
            <p className="vazio">{t.vazio}</p>
          ) : (
            <ul className="posts">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={caminho(idioma, `/blog/${p.slug}/`)} lang={LOCALE[p.idioma]}>
                    <span className="capa">{p.capa ? <img src={p.capa} alt="" loading="lazy" /> : <b aria-hidden="true">{p.titulo.charAt(0)}</b>}</span>
                    <span className="corpo">
                      <h2>{p.titulo}</h2>
                      <p>{p.resumo}</p>
                      <time dateTime={p.data}>{dataPorExtenso(p.data, idioma)}</time>
                      {p.rascunho && <span className="rascunho" lang={LOCALE[idioma]}>{t.rascunho}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Faixa>
    </>
  );
}
