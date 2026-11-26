import Documento from '@/components/layout/Documento';
import { classesFontes } from '@/components/layout/recursos';
import { metadadosRaiz } from '@/lib/metadados';

export { viewport } from '@/lib/metadados';
export const metadata = metadadosRaiz('en');

export default function LayoutRaiz({ children }: { children: React.ReactNode }) {
  return <Documento fontes={classesFontes}>{children}</Documento>;
}
