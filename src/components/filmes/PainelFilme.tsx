'use client';

import { useEffect, useRef, useState } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';
import { Fechar } from '../ui/Icones';
import { duracaoCurta, Estrelas, quando } from './formatos';
import { LOCALE } from '@/lib/i18n';
import type { Filme } from '@/lib/tipos';

/** "Descrição" e "Minha opinião" em abas; havendo só um dos textos, ele aparece sem abas. */
function Textos({ filme: f }: { filme: Filme }) {
  const { t } = useIdioma();
  const abas = [
    f.sinopse && { id: 'sobre', nome: t.filmes.sobre, corpo: <p className="sinopse">{f.sinopse}</p> },
    f.opiniao && {
      id: 'opiniao',
      nome: t.filmes.opiniao,
      // o HTML vem dos seus próprios arquivos em content/
      corpo: <div className="opiniao" lang={LOCALE[f.opiniao.idioma]} dangerouslySetInnerHTML={{ __html: f.opiniao.html }} />,
    },
  ].filter((a) => !!a);
  const [aba, setAba] = useState(0);
  const botoes = useRef<(HTMLButtonElement | null)[]>([]);

  if (!abas.length) return <div />;
  if (abas.length === 1) {
    return (
      <div>
        {abas[0].id === 'opiniao' && <h3 className="painel-titulo-texto">{abas[0].nome}</h3>}
        {abas[0].corpo}
      </div>
    );
  }
  const atual = abas[aba];

  function teclas(e: React.KeyboardEvent) {
    const passo = ({ ArrowRight: 1, ArrowLeft: -1 } as Record<string, number>)[e.key];
    if (!passo) return;
    e.preventDefault();
    const novo = (aba + passo + abas.length) % abas.length;
    setAba(novo);
    botoes.current[novo]?.focus();
  }

  return (
    <div>
      <div className="painel-abas" role="tablist" aria-label={t.filmes.abas} onKeyDown={teclas}>
        {abas.map((a, i) => (
          <button
            key={a.id} type="button" role="tab" id={`filme-aba-${a.id}`} aria-controls="filme-texto"
            aria-selected={i === aba} tabIndex={i === aba ? 0 : -1}
            ref={(el) => { botoes.current[i] = el; }} onClick={() => setAba(i)}
          >
            {a.nome}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="filme-texto" aria-labelledby={`filme-aba-${atual.id}`} tabIndex={0}>
        {atual.corpo}
      </div>
    </div>
  );
}

function Conteudo({ filme: f }: { filme: Filme }) {
  const { idioma, t } = useIdioma();
  const dados = [
    [t.filmes.assistido, f.assistido && quando(f.assistido, idioma)],
    [t.filmes.onde, f.onde],
    [t.filmes.tempo, f.duracao && duracaoCurta(f.duracao)],
    [t.filmes.generosRotulo, f.generos.join(', ')],
    [f.tipo === 'serie' ? t.filmes.criacao : t.filmes.direcao, f.direcao],
  ].filter((d): d is [string, string] => Boolean(d[1]));

  return (
    <div className="painel-rolagem">
      <div className={f.fundo ? 'painel-fundo' : 'painel-fundo vazio-fundo'}>{f.fundo && <img src={f.fundo} alt="" />}</div>
      <div className="painel-texto">
        <h2 id="titulo-do-painel">{f.titulo} <span>({f.ano})</span></h2>
        {f.nota !== undefined && <p className="painel-nota"><Estrelas nota={f.nota} rotulo={t.filmes.nota(f.nota)} /></p>}
        {f.rascunho && <p className="rascunho">{t.blog.rascunho}</p>}
        <div className="painel-grade">
          <Textos filme={f} />
          <dl>
            {dados.map(([rotulo, valor]) => <div key={rotulo}><dt>{rotulo}:</dt> <dd>{valor}</dd></div>)}
          </dl>
        </div>
      </div>
    </div>
  );
}

/** Painel lateral com os detalhes de um filme ou série. */
export default function PainelFilme({ filme, aoFechar }: { filme?: Filme; aoFechar: () => void }) {
  const { t } = useIdioma();
  const ref = useRef<HTMLDialogElement>(null);
  const comecouFora = useRef(false);
  const aberto = Boolean(filme);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (aberto && !d.open) d.showModal(); // o navegador devolve o foco ao pôster quando fecha
    if (!aberto && d.open) d.close();
  }, [aberto]);

  function fora(e: React.MouseEvent) {
    const r = ref.current!.getBoundingClientRect();
    return e.target === ref.current && e.clientX < r.left;
  }

  return (
    <dialog
      ref={ref} className="painel" aria-labelledby="titulo-do-painel"
      onCancel={(e) => { e.preventDefault(); aoFechar(); }}
      onClose={aoFechar}
      onPointerDown={(e) => { comecouFora.current = fora(e); }}
      onClick={(e) => { if (comecouFora.current && fora(e)) aoFechar(); }}
    >
      {filme && (
        <>
          <button className="icon" type="button" aria-label={t.filmes.fechar} onClick={aoFechar}><Fechar /></button>
          {/* a chave faz cada título abrir na primeira aba */}
          <Conteudo key={filme.imdb ?? filme.titulo} filme={filme} />
        </>
      )}
    </dialog>
  );
}
