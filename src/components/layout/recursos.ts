import { Bricolage_Grotesque, JetBrains_Mono, Merriweather } from 'next/font/google';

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
import '@/styles/modal/desafios.css';
import '@/styles/layout/transicoes.css';

const sans = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-sans' });
const serif = Merriweather({ subsets: ['latin'], style: ['normal', 'italic'], weight: ['400', '700'], variable: '--font-serif' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const classesFontes = `${sans.variable} ${serif.variable} ${mono.variable}`;
