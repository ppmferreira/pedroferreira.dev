import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import filmesJson from '@content/filmes.json';
import type { Filme, Post } from './tipos';

/** Rascunhos aparecem no `npm run dev` e ficam fora do site publicado. */
export const mostrarRascunhos = process.env.NODE_ENV !== 'production';

const PASTA_BLOG = path.join(process.cwd(), 'content', 'blog');

export function listarPosts(): Post[] {
  if (!fs.existsSync(PASTA_BLOG)) return [];
  return fs
    .readdirSync(PASTA_BLOG)
    .filter((f) => f.endsWith('.md'))
    .map((arquivo) => {
      const { data, content } = matter(fs.readFileSync(path.join(PASTA_BLOG, arquivo), 'utf8'));
      return {
        slug: arquivo.replace(/\.md$/, ''),
        titulo: String(data.titulo ?? arquivo),
        data: data.data instanceof Date ? data.data.toISOString().slice(0, 10) : String(data.data ?? ''),
        resumo: String(data.resumo ?? ''),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        rascunho: data.rascunho === true,
        html: marked.parse(content, { async: false }),
      };
    })
    .filter((p) => mostrarRascunhos || !p.rascunho)
    .sort((a, b) => b.data.localeCompare(a.data));
}

export function dataPorExtenso(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function listarFilmes(): Filme[] {
  return (filmesJson as Filme[]).filter((f) => mostrarRascunhos || !f.rascunho);
}
