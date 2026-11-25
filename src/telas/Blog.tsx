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
                  <Link href={caminho(idioma, `/blog/${p.slug}/`)}>
                    <time dateTime={p.data}>{dataPorExtenso(p.data, idioma)}</time>
                    <h2 lang={LOCALE[p.idioma]}>{p.titulo}{p.rascunho && <span className="rascunho">{t.rascunho}</span>}</h2>
                    <p lang={LOCALE[p.idioma]}>{p.resumo}</p>
                    <span className="tags">{p.tags.map((tag) => <span className="chip" key={tag}>{tag}</span>)}</span>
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
