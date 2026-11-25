import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';
import Curriculo from '@/telas/Curriculo';

const t = textos.en;

export const metadata = metadados('en', '/resume/', t.curriculo.rotulo, t.curriculo.descricao);

export default function Pagina() {
  return <Curriculo idioma="en" />;
}
