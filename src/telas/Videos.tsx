import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Faixa from '@/components/layout/Faixa';
import AbasVideos from '@/components/videos/AbasVideos';
import GaleriaVideos from '@/components/videos/GaleriaVideos';
import { categoriasDeVideos, listarVideos } from '@/lib/conteudo';
import { caminho, Idioma } from '@/lib/i18n';
import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';

// A exportação estática exige ao menos um endereço; este é usado enquanto não há vídeo publicado.
const SEM_CATEGORIAS = 'all';

/** Cabeçalho e abas. Fica no layout, para não recarregar ao trocar de categoria. */
export function MolduraVideos({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  const t = textos[idioma].videos;
  const categorias = categoriasDeVideos(idioma);
  const abas = [
    { href: caminho(idioma, '/videos/'), nome: t.todos },
    ...categorias.map((c) => ({ href: caminho(idioma, `/videos/${c.id}/`), nome: c.nome })),
  ];

  return (
    <>
      <CabecalhoPagina rotulo={t.rotulo} titulo={t.titulo}>
        {t.chamada}
      </CabecalhoPagina>
      <Faixa tema="dark" indice={1}>
        <div className="wrap largo">
          <div className="galeria">
            {categorias.length > 0 && <AbasVideos rotulo={t.categorias} abas={abas} />}
            {children}
          </div>
        </div>
      </Faixa>
    </>
  );
}

export function enderecosDasCategorias(idioma: Idioma) {
  const categorias = categoriasDeVideos(idioma);
  return categorias.length ? categorias.map((c) => ({ categoria: c.id })) : [{ categoria: SEM_CATEGORIAS }];
}

export function metadadosDaCategoria(idioma: Idioma, id: string): Metadata {
  const t = textos[idioma].videos;
  const categoria = categoriasDeVideos(idioma).find((c) => c.id === id);
  return categoria
    ? metadados(idioma, `/videos/${id}/`, `${categoria.nome} · ${t.rotulo}`, t.descricao)
    : { title: t.rotulo, robots: { index: false } };
}

/** Sem `categoria`, mostra todos os vídeos. */
export default function Videos({ idioma, categoria }: { idioma: Idioma; categoria?: string }) {
  const videos = listarVideos(idioma);
  const mostrados = categoria ? videos.filter((v) => v.categoriaId === categoria) : videos;
  if (categoria && !mostrados.length && categoria !== SEM_CATEGORIAS) notFound();

  return <GaleriaVideos idioma={idioma} videos={mostrados} />;
}
