import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, JetBrains_Mono, Merriweather } from 'next/font/google';
import Menu from '@/components/layout/Menu';
import Rodape from '@/components/layout/Rodape';

// a ordem das importações é a ordem de aplicação dos estilos
import '@/styles/base/tokens.css';
import '@/styles/base/reset.css';
import '@/styles/layout/faixas.css';
import '@/styles/layout/navegacao.css';
import '@/styles/layout/rodape.css';
import '@/styles/componentes/botoes.css';
import '@/styles/componentes/chips.css';
import '@/styles/componentes/linha-do-tempo.css';
import '@/styles/paginas/inicio.css';
import '@/styles/paginas/cabecalho.css';
import '@/styles/paginas/projetos.css';
import '@/styles/paginas/contato.css';
import '@/styles/paginas/blog.css';
import '@/styles/paginas/filmes.css';
import '@/styles/modal/janela.css';
import '@/styles/modal/conteudo.css';
import '@/styles/modal/diagramas.css';
import '@/styles/modal/explorador.css';

const sans = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-sans' });
const serif = Merriweather({ subsets: ['latin'], style: ['italic'], weight: ['400', '700'], variable: '--font-serif' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL('https://pedroferreira.dev'),
  title: { default: 'Pedro Ferreira', template: '%s | Pedro Ferreira' },
  description: 'Farmacêutico que usa dados, BI e inteligência artificial para transformar informação em decisão.',
};

export const viewport: Viewport = { themeColor: '#0a0a0a' };

export default function LayoutRaiz({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${serif.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      <body>
        <Menu />
        <main>{children}</main>
        <Rodape />
      </body>
    </html>
  );
}
