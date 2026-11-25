import Post, { enderecosDosPosts, metadadosDoPost } from '@/telas/Post';

export const dynamicParams = false;

export const generateStaticParams = () => enderecosDosPosts('en');

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return metadadosDoPost('en', (await params).slug);
}

export default async function Pagina({ params }: Props) {
  return <Post idioma="en" slug={(await params).slug} />;
}
