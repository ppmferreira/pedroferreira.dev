import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';
import Filmes from '@/telas/Filmes';

const t = textos.en;

export const metadata = metadados('en', '/movies/', t.filmes.rotulo, t.filmes.descricao);

export default function Pagina() {
  return <Filmes idioma="en" />;
}
