'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Para criar um item no menu, acrescente uma linha aqui. */
const ITENS = [
  { href: '/', nome: 'Início' },
  { href: '/projetos/', nome: 'Projetos' },
  { href: '/blog/', nome: 'Blog' },
  { href: '/filmes/', nome: 'Filmes' },
  { href: '/contato/', nome: 'Contato' },
];

export default function Menu() {
  const atual = (usePathname() ?? '/').replace(/\/?$/, '/');
  return (
    <nav className="top" aria-label="Principal">
      {ITENS.map((i) => {
        const ativo = i.href === '/' ? atual === '/' : atual.startsWith(i.href);
        return (
          <Link key={i.href} href={i.href} aria-current={ativo ? 'page' : undefined}>
            {i.nome}
          </Link>
        );
      })}
    </nav>
  );
}
