import Videos, { enderecosDasCategorias, metadadosDaCategoria } from '@/telas/Videos';

export const dynamicParams = false;

export const generateStaticParams = () => enderecosDasCategorias('pt');

type Props = { params: Promise<{ categoria: string }> };

export async function generateMetadata({ params }: Props) {
  return metadadosDaCategoria('pt', (await params).categoria);
}

export default async function Pagina({ params }: Props) {
  return <Videos idioma="pt" categoria={(await params).categoria} />;
}
