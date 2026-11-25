import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import { dataPorExtenso, listarPosts } from '@/lib/conteudo';
import { caminho, Idioma, LOCALE } from '@/lib/i18n';
import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';

// A exportação estática exige ao menos um endereço; este é usado enquanto não há texto publicado.
const SEM_POSTS = 'coming-soon';

export function enderecosDosPosts(idioma: Idioma) {
  const posts = listarPosts(idioma);
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: SEM_POSTS }];
}

export function metadadosDoPost(idioma: Idioma, slug: string): Metadata {
  const post = listarPosts(idioma).find((p) => p.slug === slug);
  return post
    ? metadados(idioma, `/blog/${slug}/`, post.titulo, post.resumo)
    : { title: 'Blog', robots: { index: false } };
}

export default function Post({ idioma, slug }: { idioma: Idioma; slug: string }) {
  const t = textos[idioma].blog;
  const post = listarPosts(idioma).find((p) => p.slug === slug);
  if (!post && slug !== SEM_POSTS) notFound();

  return (
    <>
      <CabecalhoPagina rotulo="Blog" titulo={post?.titulo ?? t.emBreve}>
        {post ? dataPorExtenso(post.data, idioma) : t.nenhum}
      </CabecalhoPagina>
      <Faixa tema="light" indice={1}>
        <div className="wrap">
          {/* o HTML vem dos seus próprios arquivos em content/blog */}
          {post && <article className="texto" lang={LOCALE[post.idioma]} dangerouslySetInnerHTML={{ __html: post.html }} />}
          <p className="voltar"><Link className="btn" href={caminho(idioma, '/blog/')}>{t.voltar}</Link></p>
        </div>
      </Faixa>
    </>
  );
}
