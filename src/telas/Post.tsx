import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import IndicePost from '@/components/blog/IndicePost';
import ProgressoLeitura from '@/components/blog/ProgressoLeitura';
import { Voltar } from '@/components/ui/Icones';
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
    <div className="post">
      <Link className="post-volta" href={caminho(idioma, '/blog/')}><Voltar />{t.voltar}</Link>
      {post ? (
        <>
          <ProgressoLeitura alvo="texto-do-post" />
          <header>
            <h1 lang={LOCALE[post.idioma]}>{post.titulo}</h1>
            {post.resumo && <p className="chamada" lang={LOCALE[post.idioma]}>{post.resumo}</p>}
            <p className="post-meta">
              <time dateTime={post.data}>{dataPorExtenso(post.data, idioma)}</time>
              {post.tags.length > 0 && <span lang={LOCALE[post.idioma]}>{post.tags.join(' · ')}</span>}
              {post.rascunho && <span className="rascunho">{t.rascunho}</span>}
            </p>
          </header>
          {post.capa && <img className="capa-post" src={post.capa} alt="" />}
          <div className="leitura">
            {/* o HTML vem dos seus próprios arquivos em content/blog */}
            <article id="texto-do-post" className="texto" lang={LOCALE[post.idioma]} dangerouslySetInnerHTML={{ __html: post.html }} />
            {post.indice.length > 0 && <IndicePost titulo={t.nestaPagina} lang={LOCALE[post.idioma]} secoes={post.indice} />}
          </div>
        </>
      ) : (
        <header>
          <h1>{t.emBreve}</h1>
          <p className="chamada">{t.nenhum}</p>
        </header>
      )}
    </div>
  );
}
