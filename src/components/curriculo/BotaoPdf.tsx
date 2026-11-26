import { Baixar } from '../ui/Icones';
import type { Idioma } from '@/lib/i18n';
import pdfs from '@content/curriculo-pdf.json';

/** Baixa o PDF pronto do idioma da página. Ele é gerado por scripts/gerar-curriculo-pdf.mjs. */
export default function BotaoPdf({ idioma, texto }: { idioma: Idioma; texto: string }) {
  return (
    <a className="btn primary" href={pdfs[idioma].arquivo} download>
      <Baixar />{texto}
    </a>
  );
}
