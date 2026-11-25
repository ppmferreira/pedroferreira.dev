import Documento from '@/components/layout/Documento';
import { metadadosRaiz } from '@/lib/metadados';

export { viewport } from '@/lib/metadados';
export const metadata = metadadosRaiz('pt');

export default function LayoutPt({ children }: { children: React.ReactNode }) {
  return <Documento idioma="pt">{children}</Documento>;
}
