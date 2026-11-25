import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';
import Projetos from '@/telas/Projetos';

const t = textos.pt;

export const metadata = metadados('pt', '/projects/', t.projetos.rotulo, t.projetos.descricao);

export default function Pagina() {
  return <Projetos idioma="pt" />;
}
