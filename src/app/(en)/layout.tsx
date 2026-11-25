import Documento from '@/components/layout/Documento';
import { metadadosRaiz } from '@/lib/metadados';

export { viewport } from '@/lib/metadados';
export const metadata = metadadosRaiz('en');

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Documento idioma="en">{children}</Documento>;
}
