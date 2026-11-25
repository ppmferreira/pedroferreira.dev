import { Bricolage_Grotesque, JetBrains_Mono, Merriweather } from 'next/font/google';
import Menu from './Menu';
import ProvedorIdioma from './ProvedorIdioma';
import Rodape from './Rodape';
import { Idioma, LOCALE } from '@/lib/i18n';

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
import '@/styles/paginas/curriculo.css';
import '@/styles/paginas/videos.css';
import '@/styles/paginas/academico.css';
import '@/styles/modal/janela.css';
import '@/styles/modal/conteudo.css';
import '@/styles/modal/diagramas.css';
import '@/styles/modal/explorador.css';

const sans = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-sans' });
const serif = Merriweather({ subsets: ['latin'], style: ['italic'], weight: ['400', '700'], variable: '--font-serif' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

/** Estrutura comum a todas as páginas; cada idioma tem um layout que usa este componente. */
export default function Documento({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  return (
    <html lang={LOCALE[idioma]} className={`${sans.variable} ${serif.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      <body>
        <ProvedorIdioma idioma={idioma}>
          <Menu />
          <main>{children}</main>
          <Rodape />
        </ProvedorIdioma>
      </body>
    </html>
  );
}
