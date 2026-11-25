import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';
import Inicio from '@/telas/Inicio';

const t = textos.pt;

export const metadata = metadados('pt', '/', { absolute: t.inicio.titulo });

export default function Pagina() {
  return <Inicio idioma="pt" />;
}
