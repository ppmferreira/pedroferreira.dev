import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';
import Filmes from '@/telas/Filmes';

const t = textos.pt;

export const metadata = metadados('pt', '/movies/', t.filmes.rotulo, t.filmes.descricao);

export default function Pagina() {
  return <Filmes idioma="pt" />;
}
