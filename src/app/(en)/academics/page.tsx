import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';
import Academico from '@/telas/Academico';

const t = textos.en;

export const metadata = metadados('en', '/academics/', t.academico.rotulo, t.academico.descricao);

export default function Pagina() {
  return <Academico idioma="en" />;
}
