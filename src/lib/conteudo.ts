import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { academico } from '@content/academico';
import filmesJson from '@content/filmes.json';
import videosJson from '@content/videos.json';
import { IDIOMAS, Idioma, LOCALE, Traduzido, Texto, traduzir } from './i18n';
import { porIdiomas } from './opinioes';
import type { Filme, FilmeBruto, Post, Video, VideoBruto } from './tipos';

/** Rascunhos aparecem no `npm run dev` e ficam fora do site publicado. */
export const mostrarRascunhos = process.env.NODE_ENV !== 'production';

const visivel = (item: { rascunho?: boolean }) => mostrarRascunhos || !item.rascunho;

const PASTA_BLOG = path.join(process.cwd(), 'content', 'blog');

/** Transforma um texto em trecho de endereço: 'Ciência de Dados' → 'ciencia-de-dados' */
const emEndereco = (texto: string) =>
  texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Dá um endereço a cada título de seção (##) e monta o índice do texto. */
function indexar(html: string) {
  const indice: Post['indice'] = [];
  const usados = new Set<string>();
  const comIds = html.replace(/<h2>(.*?)<\/h2>/g, (_, interno: string) => {
    const titulo = interno
      .replace(/<[^>]+>/g, '')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
    const base = emEndereco(titulo) || 'section';
    let id = base;
    for (let n = 2; usados.has(id); n++) id = `${base}-${n}`;
    usados.add(id);
    indice.push({ id, titulo });
    return `<h2 id="${id}">${interno}</h2>`;
  });
  return { html: comIds, indice };
}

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
        capa: data.capa ? String(data.capa) : undefined,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        rascunho: data.rascunho === true,
        idioma,
        ...indexar(marked.parse(content, { async: false })),
      };
    })
    .filter(visivel);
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

const PASTA_OPINIOES = path.join(process.cwd(), 'content', 'opinioes');

/**
 * Minha opinião sobre um título: o arquivo content/opinioes/<código do IMDb>.md, com os dois idiomas.
 * Sem o texto do idioma pedido vale o `comentario` do filmes.json e, por último, o outro idioma do arquivo.
 */
function lerOpiniao(idioma: Idioma, imdb?: string, comentario?: Texto): Filme['opiniao'] {
  const arquivo = path.join(PASTA_OPINIOES, `${imdb}.md`);
  const textos = porIdiomas(imdb && fs.existsSync(arquivo) ? fs.readFileSync(arquivo, 'utf8') : '');
  const html = (texto: string, l: Idioma) => ({ html: marked.parse(texto, { async: false }), idioma: l });
  if (textos[idioma]) return html(textos[idioma], idioma);
  if (comentario !== undefined) return html(traduzir(comentario, idioma), idioma);
  const outro = IDIOMAS.find((l) => textos[l]);
  return outro && html(textos[outro], outro);
}

export function listarFilmes(idioma: Idioma): Filme[] {
  const generos = (v: string[] | Traduzido<string[]>) => (Array.isArray(v) ? v : v[idioma]);
  return (filmesJson as FilmeBruto[]).filter(visivel).map(({ comentario, ...f }) => ({
    ...f,
    titulo: traduzir(f.titulo, idioma),
    capa: f.capa === undefined ? undefined : traduzir(f.capa, idioma),
    generos: generos(f.generos),
    sinopse: f.sinopse === undefined ? undefined : traduzir(f.sinopse, idioma),
    onde: f.onde === undefined ? undefined : traduzir(f.onde, idioma),
    opiniao: lerOpiniao(idioma, f.imdb, comentario),
  }));
}

export function listarVideos(idioma: Idioma): Video[] {
  return (videosJson as VideoBruto[]).filter(visivel).map((v) => ({
    ...v,
    titulo: traduzir(v.titulo, idioma),
    categoria: traduzir(v.categoria, idioma),
    // o endereço vem do nome em inglês, para a troca de idioma levar à mesma categoria
    categoriaId: emEndereco(traduzir(v.categoria, 'en')),
    descricao: v.descricao === undefined ? undefined : traduzir(v.descricao, idioma),
  }));
}

/** As categorias que têm vídeo, na ordem em que aparecem no videos.json. */
export function categoriasDeVideos(idioma: Idioma) {
  const nomes = new Map(listarVideos(idioma).map((v) => [v.categoriaId, v.categoria]));
  return [...nomes].map(([id, nome]) => ({ id, nome }));
}

/** O histórico acadêmico, ou null enquanto não houver o que publicar. */
export function lerAcademico() {
  return visivel(academico) && academico.semestres.length ? academico : null;
}
