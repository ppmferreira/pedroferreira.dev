'use client';

import { useMemo, useState } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';
import { LOCALE } from '@/lib/i18n';
import type { Filme } from '@/lib/tipos';

const ORDENS = {
  nota: { nome: 'ordemNota', comparar: (a: Filme, b: Filme) => (b.nota ?? -1) - (a.nota ?? -1) },
  ano: { nome: 'ordemAno', comparar: (a: Filme, b: Filme) => b.ano - a.ano },
  // a ordem alfabética com acentos é a mesma em inglês e em português
  titulo: { nome: 'ordemTitulo', comparar: (a: Filme, b: Filme) => a.titulo.localeCompare(b.titulo) },
} as const;

// ignora acentos e maiúsculas na busca
const normalizar = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

export default function CatalogoFilmes({ filmes }: { filmes: Filme[] }) {
  const { idioma, t } = useIdioma();
  const [busca, setBusca] = useState('');
  const [genero, setGenero] = useState('');
  const [ordem, setOrdem] = useState<keyof typeof ORDENS>('nota');

  const generos = useMemo(
    () => [...new Set(filmes.flatMap((f) => f.generos))].sort((a, b) => a.localeCompare(b, LOCALE[idioma])),
    [filmes, idioma],
  );
  const visiveis = useMemo(() => {
    const q = normalizar(busca.trim());
    return filmes
      .filter((f) => !genero || f.generos.includes(genero))
      .filter((f) => !q || normalizar(`${f.titulo} ${f.direcao ?? ''}`).includes(q))
      .sort(ORDENS[ordem].comparar);
  }, [filmes, busca, genero, ordem]);

  if (!filmes.length) return <p className="vazio">{t.filmes.montando}</p>;

  return (
    <div className="catalogo">
      <div className="filtros">
        <label>
          <span>{t.filmes.buscar}</span>
          <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder={t.filmes.exemploBusca} />
        </label>
        <label>
          <span>{t.filmes.ordenar}</span>
          <select value={ordem} onChange={(e) => setOrdem(e.target.value as keyof typeof ORDENS)}>
            {Object.entries(ORDENS).map(([id, o]) => <option key={id} value={id}>{t.filmes[o.nome]}</option>)}
          </select>
        </label>
      </div>

      <div className="generos" role="group" aria-label={t.filmes.genero}>
        {['', ...generos].map((g) => (
          <button type="button" key={g || 'todos'} aria-pressed={genero === g} onClick={() => setGenero(g)}>
            {g || t.filmes.todos}
          </button>
        ))}
      </div>

      <p className="contagem" role="status">{t.filmes.contagem(visiveis.length, filmes.length)}</p>

      {visiveis.length === 0 ? (
        <p className="vazio">{t.filmes.semResultado}</p>
      ) : (
        <ul className="filmes">
          {visiveis.map((f) => (
            <li key={`${f.titulo}-${f.ano}`}>
              <div className="topo">
                <span className="ano">{f.ano}</span>
                {f.nota !== undefined && (
                  <span className="nota" aria-label={t.filmes.nota(f.nota)}>
                    {'★'.repeat(Math.round(f.nota))}<i>{'★'.repeat(5 - Math.round(f.nota))}</i>
                  </span>
                )}
              </div>
              <h2>{f.titulo}{f.rascunho && <span className="rascunho">{t.blog.rascunho}</span>}</h2>
              {f.direcao && <p className="direcao">{f.direcao}</p>}
              {f.comentario && <p>{f.comentario}</p>}
              <div className="tags">{f.generos.map((g) => <span className="chip" key={g}>{g}</span>)}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
