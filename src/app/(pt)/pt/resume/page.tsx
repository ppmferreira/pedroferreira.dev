import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';
import Curriculo from '@/telas/Curriculo';

const t = textos.pt;

export const metadata = metadados('pt', '/resume/', t.curriculo.rotulo, t.curriculo.descricao);

export default function Pagina() {
  return <Curriculo idioma="pt" />;
}
