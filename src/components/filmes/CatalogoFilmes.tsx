'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';
import Contador from '../ui/Contador';
import { Limpar } from '../ui/Icones';
import { duracaoCurta, Estrelas } from './formatos';
import PainelFilme from './PainelFilme';
import { LOCALE } from '@/lib/i18n';
import type { Filme } from '@/lib/tipos';

// ignora acentos e maiúsculas na busca
const normalizar = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

const PREFIXO = '#title-';
/** identifica o título no endereço: o código do IMDb ou, sem ele, o nome e o ano */
const chave = (f: Filme) => f.imdb ?? `${normalizar(f.titulo).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${f.ano}`;

export default function CatalogoFilmes({ filmes }: { filmes: Filme[] }) {
  const { idioma, t } = useIdioma();
  const maior = Math.max(0, ...filmes.map((f) => f.duracao ?? 0));
  const limpo = { busca: '', tipo: '', genero: '', estrelas: '', minimo: 0, maximo: maior };
  const [filtro, setFiltro] = useState(limpo);
  const mudar = (parte: Partial<typeof limpo>) => setFiltro((f) => ({ ...f, ...parte }));

  // título aberto no painel; cada um tem link direto: /movies/#title-<código>
  const [aberto, setAberto] = useState<string | null>(null);
  const abrir = (id: string) => {
    setAberto(id);
    window.history.replaceState(window.history.state, '', PREFIXO + id);
  };
  const fechar = useCallback(() => {
    setAberto(null);
    if (window.location.hash.startsWith(PREFIXO)) {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    }
  }, []);
  useEffect(() => {
    const peloEndereco = () => {
      const { hash } = window.location;
      if (hash.startsWith(PREFIXO)) setAberto(decodeURIComponent(hash.slice(PREFIXO.length)));
    };
    peloEndereco();
    window.addEventListener('hashchange', peloEndereco);
    return () => window.removeEventListener('hashchange', peloEndereco);
  }, []);

  const generos = useMemo(
    () => [...new Set(filmes.flatMap((f) => f.generos))].sort((a, b) => a.localeCompare(b, LOCALE[idioma])),
    [filmes, idioma],
  );
  const q = normalizar(filtro.busca.trim());
  const semFaixa = filtro.minimo === 0 && filtro.maximo === maior;
  const visiveis = filmes.filter(
    (f) =>
      (!q || normalizar(`${f.titulo} ${f.direcao ?? ''}`).includes(q)) &&
      (!filtro.tipo || (f.tipo ?? 'filme') === filtro.tipo) &&
      (!filtro.genero || f.generos.includes(filtro.genero)) &&
      (!filtro.estrelas || Math.round(f.nota ?? 0) === Number(filtro.estrelas)) &&
      // quem não tem duração só aparece com a faixa inteira
      (semFaixa || (f.duracao !== undefined && f.duracao >= filtro.minimo && f.duracao <= filtro.maximo)),
  );
  const horas = Math.round(filmes.reduce((soma, f) => soma + (f.duracao ?? 0), 0) / 60);

  if (!filmes.length) return <p className="vazio">{t.filmes.montando}</p>;

  return (
    <div className="catalogo">
      <dl className="totais">
        <div><dt>{t.filmes.horas}</dt><dd><Contador valor={horas} /></dd></div>
        <div><dt>{t.filmes.titulos}</dt><dd><Contador valor={filmes.length} /></dd></div>
      </dl>

      <div className="filtros">
        <label>
          <span>{t.filmes.rotuloTitulo}</span>
          <input type="search" value={filtro.busca} onChange={(e) => mudar({ busca: e.target.value })} placeholder={t.filmes.exemploBusca} />
        </label>
        <label>
          <span>{t.filmes.tipo}</span>
          <select value={filtro.tipo} onChange={(e) => mudar({ tipo: e.target.value })}>
            <option value="">{t.filmes.qualquer}</option>
            <option value="filme">{t.filmes.filme}</option>
            <option value="serie">{t.filmes.serie}</option>
          </select>
        </label>
        <fieldset>
          <legend>{t.filmes.duracao}</legend>
          <div className="faixa-dupla" style={{ ['--de' as string]: `${maior ? (filtro.minimo / maior) * 100 : 0}%`, ['--ate' as string]: `${maior ? (filtro.maximo / maior) * 100 : 100}%` }}>
            <input type="range" min={0} max={maior} value={filtro.minimo} disabled={!maior} aria-label={t.filmes.minimo}
              onChange={(e) => mudar({ minimo: Math.min(Number(e.target.value), filtro.maximo) })} />
            <input type="range" min={0} max={maior} value={filtro.maximo} disabled={!maior} aria-label={t.filmes.maximo}
              onChange={(e) => mudar({ maximo: Math.max(Number(e.target.value), filtro.minimo) })} />
          </div>
          <p className="limites">
            <span>{t.filmes.minimo}: {duracaoCurta(filtro.minimo)}</span>
            <span>{t.filmes.maximo}: {filtro.maximo === maior ? t.filmes.qualquer : duracaoCurta(filtro.maximo)}</span>
          </p>
        </fieldset>
        <label>
          <span>{t.filmes.genero}</span>
          <select value={filtro.genero} onChange={(e) => mudar({ genero: e.target.value })}>
            <option value="">{t.filmes.qualquer}</option>
            {generos.map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
        <label>
          <span>{t.filmes.estrelas}</span>
          <select value={filtro.estrelas} onChange={(e) => mudar({ estrelas: e.target.value })}>
            <option value="">{t.filmes.qualquer}</option>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{'★'.repeat(n)}</option>)}
          </select>
        </label>
        <button type="button" className="btn" onClick={() => setFiltro(limpo)}><Limpar />{t.filmes.limpar}</button>
      </div>

      <p className="contagem" role="status">{t.filmes.contagem(visiveis.length, filmes.length)}</p>

      {visiveis.length === 0 ? (
        <p className="vazio">{t.filmes.semResultado}</p>
      ) : (
        <ul className="filmes">
          {visiveis.map((f) => (
            <li key={chave(f)}>
              <button type="button" aria-haspopup="dialog" onClick={() => abrir(chave(f))}>
                <span className="poster">
                  {f.capa ? <img src={f.capa} alt="" loading="lazy" /> : <b aria-hidden="true">{f.titulo}</b>}
                </span>
                <span className="sr">{f.titulo} ({f.ano}){f.nota !== undefined && `, ${t.filmes.nota(f.nota)}`}</span>
                {f.nota !== undefined && <Estrelas nota={f.nota} />}
              </button>
            </li>
          ))}
        </ul>
      )}

      <PainelFilme filme={filmes.find((f) => chave(f) === aberto)} aoFechar={fechar} />
    </div>
  );
}
