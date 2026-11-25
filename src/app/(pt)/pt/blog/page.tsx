import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';
import Blog from '@/telas/Blog';

const t = textos.pt;

export const metadata = metadados('pt', '/blog/', 'Blog', t.blog.descricao);

export default function Pagina() {
  return <Blog idioma="pt" />;
}
