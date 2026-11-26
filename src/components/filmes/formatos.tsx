import { Idioma, LOCALE } from '@/lib/i18n';

export const duracaoCurta = (min: number) => (min >= 60 ? `${Math.floor(min / 60)}h ${min % 60}m` : `${min}m`);

/** 'AAAA-MM' ou 'AAAA-MM-DD' por extenso; outro formato aparece como foi escrito. */
export function quando(valor: string, idioma: Idioma) {
  if (!/^\d{4}-\d{2}(-\d{2})?$/.test(valor)) return valor;
  const comDia = valor.length === 10;
  const data = new Date(`${comDia ? valor : `${valor}-01`}T00:00:00Z`);
  if (Number.isNaN(data.getTime())) return valor;
  return data.toLocaleDateString(LOCALE[idioma], { day: comDia ? 'numeric' : undefined, month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function Estrelas({ nota, rotulo }: { nota: number; rotulo?: string }) {
  const cheias = Math.round(nota);
  return (
    <span className="nota" {...(rotulo ? { role: 'img', 'aria-label': rotulo } : { 'aria-hidden': true })}>
      {'★'.repeat(cheias)}<i>{'★'.repeat(5 - cheias)}</i>
    </span>
  );
}
