import type { Projeto } from '@/lib/tipos';
import mmorpg from './mmorpg';
import vitalar from './vitalar';
import inspecoes from './inspecoes';
import egfr from './egfr';
import cortesStudio from './cortes-studio';

// a ordem desta lista é a ordem na página
export const projetos: Projeto[] = [mmorpg, vitalar, inspecoes, egfr, cortesStudio];
