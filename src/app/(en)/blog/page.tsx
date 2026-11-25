import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';
import Blog from '@/telas/Blog';

const t = textos.en;

export const metadata = metadados('en', '/blog/', 'Blog', t.blog.descricao);

export default function Pagina() {
  return <Blog idioma="en" />;
}
