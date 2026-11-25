'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useIdioma } from './ProvedorIdioma';
import { caminho, IDIOMAS, rotaSemIdioma } from '@/lib/i18n';

/** Para criar um item no menu, acrescente uma linha aqui e o nome em src/lib/textos.ts. */
const ITENS = [
  { rota: '/', nome: 'inicio' },
  { rota: '/projects/', nome: 'projetos' },
  { rota: '/blog/', nome: 'blog' },
  { rota: '/movies/', nome: 'filmes' },
  { rota: '/contact/', nome: 'contato' },
] as const;

export default function Menu() {
  const { idioma, t } = useIdioma();
  const atual = rotaSemIdioma((usePathname() ?? '/').replace(/\/?$/, '/'));
  return (
    <nav className="top" aria-label={t.menu.rotulo}>
      {ITENS.map((i) => {
        const ativo = i.rota === '/' ? atual === '/' : atual.startsWith(i.rota);
        return (
          <Link key={i.rota} href={caminho(idioma, i.rota)} aria-current={ativo ? 'page' : undefined}>
            {t.menu[i.nome]}
          </Link>
        );
      })}
      {/* leva à mesma página no outro idioma */}
      <span className="langs" role="group" aria-label={t.idioma.rotulo}>
        {IDIOMAS.map((l) => (
          <Link key={l} href={caminho(l, atual)} hrefLang={l} aria-current={l === idioma ? 'true' : undefined}>
            {l}
          </Link>
        ))}
      </span>
    </nav>
  );
}
