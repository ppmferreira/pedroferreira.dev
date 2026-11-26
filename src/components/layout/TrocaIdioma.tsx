'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useTransition } from 'react';
import { useIdioma } from './ProvedorIdioma';
import { BandeiraBrasil, BandeiraEUA } from '../ui/Icones';
import { caminho, Idioma, LOCALE } from '@/lib/i18n';

/** A dica é escrita no idioma de destino, para quem só lê aquele. */
const DICA: Record<Idioma, string> = { en: 'Read in English', pt: 'Ler em português' };

/** Chave com as duas bandeiras: leva à mesma página no outro idioma, sem recarregar e sem perder a posição. */
export default function TrocaIdioma({ rota }: { rota: string }) {
  const { idioma } = useIdioma();
  const outro: Idioma = idioma === 'en' ? 'pt' : 'en';
  const destino = caminho(outro, rota);
  const router = useRouter();
  const [trocando, iniciar] = useTransition();

  // deixa a outra versão pronta antes do clique (no site publicado)
  useEffect(() => router.prefetch(destino), [router, destino]);

  function trocar(e: React.MouseEvent) {
    // com Ctrl, Shift etc. o navegador abre em outra aba, como em qualquer link
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (trocando) return;
    iniciar(() => router.push(destino + window.location.hash, { scroll: false }));
  }

  return (
    // o marcador já desliza no clique, antes de a outra página chegar
    <Link className="troca" data-marcado={trocando ? outro : idioma} href={destino} hrefLang={outro} lang={LOCALE[outro]} title={DICA[outro]} aria-label={DICA[outro]} aria-busy={trocando} onClick={trocar}>
      <i aria-hidden="true" />
      <BandeiraEUA />
      <BandeiraBrasil />
    </Link>
  );
}
