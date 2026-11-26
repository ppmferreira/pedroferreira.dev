'use client';

import { useCallback, useState } from 'react';
import { useRolagem } from './useRolagem';
import type { Post } from '@/lib/tipos';

type Props = { titulo: string; lang: string; secoes: Post['indice'] };

/** Índice "Neste texto", com destaque para a seção que está sendo lida. */
export default function IndicePost({ titulo, lang, secoes }: Props) {
  const [atual, setAtual] = useState(secoes[0]?.id);

  useRolagem(useCallback(() => {
    // vale a última seção cujo título já passou do terço de cima da tela
    const passadas = secoes.filter((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) < innerHeight / 3);
    // no fim da página, as últimas seções podem não chegar até lá
    const noFim = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const secao = noFim ? secoes[secoes.length - 1] : passadas[passadas.length - 1];
    setAtual((secao ?? secoes[0])?.id);
  }, [secoes]));

  return (
    <nav className="indice-post" aria-label={titulo}>
      <b>{titulo}</b>
      <ul lang={lang}>
        {secoes.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={s.id === atual ? 'location' : undefined}>{s.titulo}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
