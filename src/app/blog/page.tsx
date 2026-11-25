import type { Metadata } from 'next';
import Link from 'next/link';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import { dataPorExtenso, listarPosts } from '@/lib/conteudo';

export const metadata: Metadata = { title: 'Blog', description: 'Textos de Pedro Ferreira.' };

export default function Blog() {
  const posts = listarPosts();
  return (
    <>
      <CabecalhoPagina rotulo="Blog" titulo="O que ando escrevendo">
        Dados, farmácia, tecnologia e o que mais valer um texto.
      </CabecalhoPagina>
      <Faixa tema="light" indice={1}>
        <div className="wrap">
          {posts.length === 0 ? (
            <p className="vazio">Nenhum texto publicado ainda. Volte em breve.</p>
          ) : (
            <ul className="posts">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}/`}>
                    <time dateTime={p.data}>{dataPorExtenso(p.data)}</time>
                    <h2>{p.titulo}{p.rascunho && <span className="rascunho">Rascunho</span>}</h2>
                    <p>{p.resumo}</p>
                    <span className="tags">{p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</span>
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
