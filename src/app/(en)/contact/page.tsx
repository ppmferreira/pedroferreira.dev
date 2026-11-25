import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';
import Contato from '@/telas/Contato';

const t = textos.en;

export const metadata = metadados('en', '/contact/', t.contato.rotulo, t.contato.descricao);

export default function Pagina() {
  return <Contato idioma="en" />;
}
