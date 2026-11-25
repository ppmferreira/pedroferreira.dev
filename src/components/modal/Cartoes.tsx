import type { Par } from '@/lib/tipos';

export default function Cartoes({ itens }: { itens: Par[] }) {
  return (
    <ul className="points">
      {itens.map(([titulo, texto]) => (
        <li key={titulo}><b>{titulo}</b>{texto}</li>
      ))}
    </ul>
  );
}
