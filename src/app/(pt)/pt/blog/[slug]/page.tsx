import Post, { enderecosDosPosts, metadadosDoPost } from '@/telas/Post';

export const dynamicParams = false;

export const generateStaticParams = () => enderecosDosPosts('pt');

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return metadadosDoPost('pt', (await params).slug);
}

export default async function Pagina({ params }: Props) {
  return <Post idioma="pt" slug={(await params).slug} />;
}
