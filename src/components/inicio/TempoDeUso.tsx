'use client';

import { useEffect, useState } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';

/** "4 anos": calculado com a data de quem está visitando, sem precisar publicar o site de novo. */
export default function TempoDeUso({ desde, anoGerado }: { desde: number; anoGerado: number }) {
  const { t } = useIdioma();
  // começa com o ano em que o site foi gerado e passa para o de hoje no navegador
  const [ano, setAno] = useState(anoGerado);
  useEffect(() => setAno(new Date().getFullYear()), []);
  return <small>{t.inicio.anos(ano - desde)}</small>;
}
