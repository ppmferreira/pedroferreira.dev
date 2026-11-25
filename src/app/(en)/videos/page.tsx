import { metadados } from '@/lib/metadados';
import { textos } from '@/lib/textos';
import Videos from '@/telas/Videos';

const t = textos.en;

export const metadata = metadados('en', '/videos/', t.videos.rotulo, t.videos.descricao);

export default function Pagina() {
  return <Videos idioma="en" />;
}
