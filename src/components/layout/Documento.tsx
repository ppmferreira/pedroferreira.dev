'use client';

import { usePathname } from 'next/navigation';
import BarraCarregando from './BarraCarregando';
import Menu from './Menu';
import ProvedorIdioma from './ProvedorIdioma';
import Rodape from './Rodape';
import { Idioma, idiomaDoEndereco, LOCALE } from '@/lib/i18n';

type Props = {
  fontes: string;
  /** só para páginas sem endereço próprio, como a de erro */
  idiomaFixo?: Idioma;
  children: React.ReactNode;
};

/**
 * Estrutura comum a todas as páginas. O idioma vem do endereço, e um único documento serve
 * aos dois: assim a troca de idioma é instantânea, sem recarregar a página.
 */
export default function Documento({ fontes, idiomaFixo, children }: Props) {
  const endereco = usePathname();
  const idioma = idiomaFixo ?? idiomaDoEndereco(endereco ?? '/');
  return (
    <html lang={LOCALE[idioma]} className={fontes} data-scroll-behavior="smooth">
      <body>
        <ProvedorIdioma idioma={idioma}>
          <Menu />
          <BarraCarregando />
          <main>{children}</main>
          <Rodape />
        </ProvedorIdioma>
      </body>
    </html>
  );
}
