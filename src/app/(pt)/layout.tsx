import { metadadosRaiz } from '@/lib/metadados';

// a descrição do site em português; o documento é o mesmo de src/app/layout.tsx
export const metadata = metadadosRaiz('pt');

export default function LayoutPt({ children }: { children: React.ReactNode }) {
  return children;
}
