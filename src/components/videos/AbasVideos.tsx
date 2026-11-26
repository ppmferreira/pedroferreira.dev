'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = { rotulo: string; abas: { href: string; nome: string }[] };

/** Cada categoria tem o próprio endereço; a troca mantém a posição da página. */
export default function AbasVideos({ rotulo, abas }: Props) {
  const atual = (usePathname() ?? '').replace(/\/?$/, '/');

  return (
    <nav className="abas" aria-label={rotulo}>
      {abas.map((a) => (
        <Link key={a.href} href={a.href} scroll={false} aria-current={a.href === atual ? 'page' : undefined}>{a.nome}</Link>
      ))}
    </nav>
  );
}
