import FundoAnimado from '../fundo/FundoAnimado';
import type { Tema } from '../fundo/motor/config';

type Props = {
  tema: Tema;
  /** posição da faixa na página: define a mistura e o movimento do fundo */
  indice: number;
  children: React.ReactNode;
  className?: string;
  destaque?: boolean;
};

/** Seção de largura total (preta, branca ou laranja) com o próprio fundo animado. */
export default function Faixa({ tema, indice, children, className = '', destaque }: Props) {
  return (
    <div className={`band ${tema} ${className}`.trim()} data-scene={destaque ? 'hero' : undefined}>
      <FundoAnimado variante={indice} tema={tema} />
      {children}
    </div>
  );
}
