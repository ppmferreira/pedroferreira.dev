import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import filmesJson from '@content/filmes.json';
import { IDIOMAS, Idioma, LOCALE, Traduzido } from './i18n';
import type { Filme, FilmeBruto, Post } from './tipos';

/** Rascunhos aparecem no `npm run dev` e ficam fora do site publicado. */
export const mostrarRascunhos = process.env.NODE_ENV !== 'production';

const PASTA_BLOG = path.join(process.cwd(), 'content', 'blog');

function lerPasta(idioma: Idioma): Post[] {
  const pasta = path.join(PASTA_BLOG, idioma);
  if (!fs.existsSync(pasta)) return [];
  return fs
    .readdirSync(pasta)
    .filter((f) => f.endsWith('.md'))
    .map((arquivo) => {
      const { data, content } = matter(fs.readFileSync(path.join(pasta, arquivo), 'utf8'));
      return {
        slug: arquivo.replace(/\.md$/, ''),
        titulo: String(data.titulo ?? arquivo),
        data: data.data instanceof Date ? data.data.toISOString().slice(0, 10) : String(data.data ?? ''),
        resumo: String(data.resumo ?? ''),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        rascunho: data.rascunho === true,
        idioma,
        html: marked.parse(content, { async: false }),
      };
    })
    .filter((p) => mostrarRascunhos || !p.rascunho);
}

/** Textos no idioma pedido; o que ainda não foi traduzido aparece no outro idioma. */
export function listarPosts(idioma: Idioma): Post[] {
  const porSlug = new Map<string, Post>();
  // o idioma pedido é lido por último, para substituir a versão no outro idioma
  for (const l of [...IDIOMAS.filter((i) => i !== idioma), idioma]) {
    for (const p of lerPasta(l)) porSlug.set(p.slug, p);
  }
  return [...porSlug.values()].sort((a, b) => b.data.localeCompare(a.data));
}

export function dataPorExtenso(iso: string, idioma: Idioma) {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString(LOCALE[idioma], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function listarFilmes(idioma: Idioma): Filme[] {
  // aceita um valor único ou um objeto { en, pt }
  const escolher = <T extends string | string[]>(v: T | Traduzido<T>) =>
    (typeof v === 'string' || Array.isArray(v) ? v : v[idioma]) as T;
  return (filmesJson as FilmeBruto[])
    .filter((f) => mostrarRascunhos || !f.rascunho)
    .map((f) => ({
      ...f,
      titulo: escolher(f.titulo),
      generos: escolher(f.generos),
      comentario: f.comentario === undefined ? undefined : escolher(f.comentario),
    }));
}
