'use client';

import { useIdioma } from '../layout/ProvedorIdioma';
import type { Projeto } from '@/lib/tipos';

export default function Desafios({ itens }: { itens: NonNullable<Projeto['desafios']> }) {
  const { t } = useIdioma();
  return (
    <ol className="desafios">
      {itens.map(({ desafio, solucao }) => (
        <li key={desafio}>
          <h4>{desafio}</h4>
          <p><b>{t.modal.solucao}</b>{solucao}</p>
        </li>
      ))}
    </ol>
  );
}
