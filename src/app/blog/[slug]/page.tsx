import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import { dataPorExtenso, listarPosts } from '@/lib/conteudo';

// A exportação estática exige ao menos um endereço; este é usado enquanto não há texto publicado.
const SEM_POSTS = 'em-breve';

export const dynamicParams = false;

export function generateStaticParams() {
  const posts = listarPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: SEM_POSTS }];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = listarPosts().find((p) => p.slug === slug);
  return post
    ? { title: post.titulo, description: post.resumo }
    : { title: 'Blog', robots: { index: false } };
}

export default async function PaginaPost({ params }: Props) {
  const { slug } = await params;
  const post = listarPosts().find((p) => p.slug === slug);
  if (!post && slug !== SEM_POSTS) notFound();

  return (
    <>
      <CabecalhoPagina rotulo="Blog" titulo={post?.titulo ?? 'Em breve'}>
        {post ? dataPorExtenso(post.data) : 'Nenhum texto publicado ainda.'}
      </CabecalhoPagina>
      <Faixa tema="light" indice={1}>
        <div className="wrap">
          {/* o HTML vem dos seus próprios arquivos em content/blog */}
          {post && <article className="texto" dangerouslySetInnerHTML={{ __html: post.html }} />}
          <p className="voltar"><Link className="btn" href="/blog/">Voltar para o blog</Link></p>
        </div>
      </Faixa>
    </>
  );
}
