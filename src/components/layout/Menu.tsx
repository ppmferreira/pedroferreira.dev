'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useIdioma } from './ProvedorIdioma';
import { caminho, IDIOMAS, rotaSemIdioma } from '@/lib/i18n';

/** Para criar um item no menu, acrescente uma linha aqui e o nome em src/lib/textos.ts. */
const ITENS = [
  { rota: '/', nome: 'inicio' },
  { rota: '/resume/', nome: 'curriculo' },
  { rota: '/blog/', nome: 'blog' },
  { rota: '/projects/', nome: 'projetos' },
  { rota: '/videos/', nome: 'videos' },
  { rota: '/movies/', nome: 'filmes' },
  { rota: '/academics/', nome: 'academico' },
  { rota: '/contact/', nome: 'contato' },
] as const;

export default function Menu() {
  const { idioma, t } = useIdioma();
  const atual = rotaSemIdioma((usePathname() ?? '/').replace(/\/?$/, '/'));
  const [aberto, setAberto] = useState(false);

  // fecha o menu do celular ao trocar de página ou apertar Esc
  useEffect(() => setAberto(false), [atual]);
  useEffect(() => {
    if (!aberto) return;
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false);
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [aberto]);

  return (
    <nav className="top" aria-label={t.menu.rotulo}>
      <button type="button" className="menu-botao" aria-expanded={aberto} aria-controls="menu-itens" onClick={() => setAberto((v) => !v)}>
        <i aria-hidden="true" />{t.menu.abrir}
      </button>
      <div className={aberto ? 'itens aberto' : 'itens'} id="menu-itens">
        {ITENS.map((i) => {
          const ativo = i.rota === '/' ? atual === '/' : atual.startsWith(i.rota);
          return (
            <Link key={i.rota} href={caminho(idioma, i.rota)} aria-current={ativo ? 'page' : undefined} onClick={() => setAberto(false)}>
              {t.menu[i.nome]}
            </Link>
          );
        })}
      </div>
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
