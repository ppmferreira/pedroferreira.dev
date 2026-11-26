import { MolduraVideos } from '@/telas/Videos';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <MolduraVideos idioma="pt">{children}</MolduraVideos>;
}
