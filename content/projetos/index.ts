import type { Idioma, Traduzido } from '@/lib/i18n';
import type { Projeto } from '@/lib/tipos';
import mmorpg from './mmorpg';
import vitalar from './vitalar';
import inspecoes from './inspecoes';
import egfr from './egfr';
import cortesStudio from './cortes-studio';

// a ordem desta lista é a ordem na página
const projetos: Traduzido<Projeto>[] = [mmorpg, vitalar, inspecoes, egfr, cortesStudio];

export const listarProjetos = (idioma: Idioma) => projetos.map((p) => p[idioma]);
