'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';
import { useIdioma } from './ProvedorIdioma';
import { BandeiraBrasil, BandeiraEUA, Marca, Seta } from '../ui/Icones';
import { caminho, Idioma, IDIOMAS, LOCALE } from '@/lib/i18n';

/** Cada opção é escrita no próprio idioma, para quem só lê aquele. */
const OPCOES = {
  en: { nome: 'English', rotulo: 'Language: English', Bandeira: BandeiraEUA },
  pt: { nome: 'Português', rotulo: 'Idioma: Português', Bandeira: BandeiraBrasil },
};

/** Lista de seleção: leva à mesma página no idioma escolhido, sem recarregar e sem perder a posição. */
export default function TrocaIdioma({ rota }: { rota: string }) {
  const { idioma } = useIdioma();
  const outro: Idioma = idioma === 'en' ? 'pt' : 'en';
  const destino = caminho(outro, rota);
  const router = useRouter();
  const [trocando, iniciar] = useTransition();
  const [aberto, setAberto] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  // deixa a outra versão pronta antes do clique (no site publicado)
  useEffect(() => router.prefetch(destino), [router, destino]);

  // a lista fecha ao trocar de página, ao clicar ou focar fora dela e com Esc
  useEffect(() => setAberto(false), [rota, idioma]);
  useEffect(() => {
    if (!aberto) return;
    const fora = (e: Event) => !caixa.current?.contains(e.target as Node) && setAberto(false);
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setAberto(false);
      botao.current?.focus();
    };
    document.addEventListener('pointerdown', fora);
    document.addEventListener('focusin', fora);
    document.addEventListener('keydown', tecla);
    return () => {
      document.removeEventListener('pointerdown', fora);
      document.removeEventListener('focusin', fora);
      document.removeEventListener('keydown', tecla);
    };
  }, [aberto]);

  function escolher(e: React.MouseEvent, opcao: Idioma) {
    // com Ctrl, Shift etc. o navegador abre em outra aba, como em qualquer link
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setAberto(false);
    botao.current?.focus();
    if (opcao === idioma || trocando) return;
    iniciar(() => router.push(destino + window.location.hash, { scroll: false }));
  }

  // o botão já mostra o idioma escolhido antes de a outra página chegar
  const mostrado = trocando ? outro : idioma;
  const { Bandeira } = OPCOES[mostrado];

  return (
    <div className="idioma" ref={caixa}>
      <button ref={botao} type="button" aria-expanded={aberto} aria-controls="idioma-lista" aria-label={OPCOES[mostrado].rotulo} aria-busy={trocando} onClick={() => setAberto((v) => !v)}>
        <Bandeira />
        {mostrado.toUpperCase()}
        <Seta />
      </button>
      <ul id="idioma-lista" hidden={!aberto}>
        {IDIOMAS.map((opcao) => {
          const o = OPCOES[opcao];
          return (
            <li key={opcao}>
              <Link href={caminho(opcao, rota)} hrefLang={opcao} lang={LOCALE[opcao]} aria-current={opcao === idioma ? 'true' : undefined} onClick={(e) => escolher(e, opcao)}>
                <o.Bandeira />
                {o.nome}
                <Marca />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
