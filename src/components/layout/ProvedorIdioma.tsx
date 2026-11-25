'use client';

import { createContext, useContext } from 'react';
import { Idioma, PADRAO } from '@/lib/i18n';
import { textos } from '@/lib/textos';

const Contexto = createContext<Idioma>(PADRAO);

export default function ProvedorIdioma({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  return <Contexto.Provider value={idioma}>{children}</Contexto.Provider>;
}

/** Idioma atual e textos da interface, para componentes que rodam no navegador. */
export function useIdioma() {
  const idioma = useContext(Contexto);
  return { idioma, t: textos[idioma] };
}
