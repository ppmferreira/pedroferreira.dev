import Videos, { enderecosDasCategorias, metadadosDaCategoria } from '@/telas/Videos';

export const dynamicParams = false;

export const generateStaticParams = () => enderecosDasCategorias('en');

type Props = { params: Promise<{ categoria: string }> };

export async function generateMetadata({ params }: Props) {
  return metadadosDaCategoria('en', (await params).categoria);
}

export default async function Pagina({ params }: Props) {
  return <Videos idioma="en" categoria={(await params).categoria} />;
}
