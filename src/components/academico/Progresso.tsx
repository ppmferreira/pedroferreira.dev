'use client';

import { useEffect, useState } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';
import { LOCALE } from '@/lib/i18n';

const meses = (d: Date) => d.getUTCFullYear() * 12 + d.getUTCMonth();

/** Barra de andamento do curso, calculada com a data de quem está visitando. */
export default function Progresso({ inicio, fim, compilado }: { inicio: string; fim: string; compilado: string }) {
  const { idioma, t } = useIdioma();
  // começa com a data da compilação e passa para a de hoje no navegador
  const [agora, setAgora] = useState(() => new Date(compilado));
  useEffect(() => setAgora(new Date()), []);

  const de = new Date(`${inicio}-01T00:00:00Z`);
  const ate = new Date(`${fim}-01T00:00:00Z`);
  // conta o mês final inteiro
  const termino = new Date(Date.UTC(ate.getUTCFullYear(), ate.getUTCMonth() + 1, 1));
  const parte = Math.min(1, Math.max(0, (agora.getTime() - de.getTime()) / (termino.getTime() - de.getTime())));
  const porcento = Math.floor(parte * 100);
  const nome = (d: Date) => d.toLocaleDateString(LOCALE[idioma], { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const restam = parte >= 1 ? 0 : meses(termino) - meses(agora);

  return (
    <div className="progresso">
      <p><span>{nome(de)}</span>{parte < 1 && <b>{nome(agora)}</b>}<span>{nome(ate)}</span></p>
      <div role="progressbar" aria-label={t.academico.progresso} aria-valuemin={0} aria-valuemax={100} aria-valuenow={porcento}>
        <i style={{ width: `${parte * 100}%` }} />
      </div>
      <p><span>{t.academico.completo(porcento)}</span><span>{t.academico.faltam(restam)}</span></p>
    </div>
  );
}
