import Link from 'next/link';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';

export default function NaoEncontrada() {
  return (
    <>
      <CabecalhoPagina rotulo="Erro 404" titulo="Essa página não existe">
        O endereço pode ter mudado ou estar incompleto.
      </CabecalhoPagina>
      <p style={{ textAlign: 'center', padding: '40px 20px' }}>
        <Link className="btn" href="/" style={{ ['--ink' as string]: '#fff', ['--acc' as string]: '#FF6A13' }}>
          Voltar ao início
        </Link>
      </p>
    </>
  );
}
