import type { Metadata } from 'next';
import Link from 'next/link';
import CabecalhoPagina from '@/components/layout/CabecalhoPagina';
import Documento from '@/components/layout/Documento';
import { classesFontes } from '@/components/layout/recursos';
import { caminho, IDIOMAS, LOCALE } from '@/lib/i18n';
import { textos } from '@/lib/textos';

export { viewport } from '@/lib/metadados';
export const metadata: Metadata = { title: `${textos.en.erro.rotulo} | Pedro Ferreira` };

export default function NaoEncontrada() {
  const t = textos.en.erro;
  return (
    <Documento fontes={classesFontes} idiomaFixo="en">
      <CabecalhoPagina rotulo={t.rotulo} titulo={t.titulo}>
        {t.texto}
      </CabecalhoPagina>
      <p style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, padding: '40px 20px' }}>
        {IDIOMAS.map((l) => (
          <Link key={l} className="btn" lang={LOCALE[l]} href={caminho(l, '/')} style={{ ['--ink' as string]: '#fff', ['--acc' as string]: '#FF6A13' }}>
            {textos[l].erro.voltar}
          </Link>
        ))}
      </p>
    </Documento>
  );
}
