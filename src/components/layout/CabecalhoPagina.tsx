import FundoAnimado from '../fundo/FundoAnimado';

type Props = {
  rotulo: string;
  titulo: string;
  /** para páginas em que o cabeçalho fica dentro de uma faixa que já tem o fundo animado */
  semFundo?: boolean;
  children?: React.ReactNode;
};

export default function CabecalhoPagina({ rotulo, titulo, semFundo, children }: Props) {
  return (
    <header className={semFundo ? 'pagehead' : 'pagehead band dark'}>
      {!semFundo && <FundoAnimado variante={0} tema="dark" />}
      <p className="eyebrow">{rotulo}</p>
      <h1>{titulo}</h1>
      {children && <p>{children}</p>}
    </header>
  );
}
