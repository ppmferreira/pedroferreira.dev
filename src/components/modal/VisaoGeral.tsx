import Cartoes from './Cartoes';
import type { Projeto } from '@/lib/tipos';

export default function VisaoGeral({ projeto: p }: { projeto: Projeto }) {
  return (
    <>
      {p.numeros && (
        <div className="stats">
          {p.numeros.map(([valor, legenda]) => (
            <div key={legenda}><b>{valor}</b><span>{legenda}</span></div>
          ))}
        </div>
      )}
      <p>{p.sobre ?? p.resumo}</p>
      {p.destaques && <Cartoes itens={p.destaques} />}
    </>
  );
}
