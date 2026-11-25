'use client';

import { useMemo, useState } from 'react';
import type { Filme } from '@/lib/tipos';

const ORDENS = {
  nota: { nome: 'Melhor nota', comparar: (a: Filme, b: Filme) => (b.nota ?? -1) - (a.nota ?? -1) },
  ano: { nome: 'Mais recentes', comparar: (a: Filme, b: Filme) => b.ano - a.ano },
  titulo: { nome: 'Título (A–Z)', comparar: (a: Filme, b: Filme) => a.titulo.localeCompare(b.titulo, 'pt-BR') },
};

// ignora acentos e maiúsculas na busca
const normalizar = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

export default function CatalogoFilmes({ filmes }: { filmes: Filme[] }) {
  const [busca, setBusca] = useState('');
  const [genero, setGenero] = useState('');
  const [ordem, setOrdem] = useState<keyof typeof ORDENS>('nota');

  const generos = useMemo(
    () => [...new Set(filmes.flatMap((f) => f.generos))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
    [filmes],
  );
  const visiveis = useMemo(() => {
    const q = normalizar(busca.trim());
    return filmes
      .filter((f) => !genero || f.generos.includes(genero))
      .filter((f) => !q || normalizar(`${f.titulo} ${f.direcao ?? ''}`).includes(q))
      .sort(ORDENS[ordem].comparar);
  }, [filmes, busca, genero, ordem]);

  if (!filmes.length) return <p className="vazio">O catálogo ainda está sendo montado. Volte em breve.</p>;

  return (
    <div className="catalogo">
      <div className="filtros">
        <label>
          <span>Buscar</span>
          <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Título ou direção" />
        </label>
        <label>
          <span>Ordenar por</span>
          <select value={ordem} onChange={(e) => setOrdem(e.target.value as keyof typeof ORDENS)}>
            {Object.entries(ORDENS).map(([id, o]) => <option key={id} value={id}>{o.nome}</option>)}
          </select>
        </label>
      </div>

      <div className="generos" role="group" aria-label="Filtrar por gênero">
        {['', ...generos].map((g) => (
          <button type="button" key={g || 'todos'} aria-pressed={genero === g} onClick={() => setGenero(g)}>
            {g || 'Todos'}
          </button>
        ))}
      </div>

      <p className="contagem" role="status">{visiveis.length} de {filmes.length} filmes</p>

      {visiveis.length === 0 ? (
        <p className="vazio">Nenhum filme com esses filtros. Limpe a busca ou escolha “Todos”.</p>
      ) : (
        <ul className="filmes">
          {visiveis.map((f) => (
            <li key={`${f.titulo}-${f.ano}`}>
              <div className="topo">
                <span className="ano">{f.ano}</span>
                {f.nota !== undefined && (
                  <span className="nota" aria-label={`Nota ${f.nota} de 5`}>
                    {'★'.repeat(Math.round(f.nota))}<i>{'★'.repeat(5 - Math.round(f.nota))}</i>
                  </span>
                )}
              </div>
              <h2>{f.titulo}{f.rascunho && <span className="rascunho">Rascunho</span>}</h2>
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
