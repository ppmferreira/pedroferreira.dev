import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';
import Inicio from '@/telas/Inicio';

const t = textos.en;

export const metadata = metadados('en', '/', { absolute: t.inicio.titulo });

export default function Pagina() {
  return <Inicio idioma="en" />;
}
