'use client';

import { Baixar } from '../ui/Icones';

/** O navegador gera o PDF: na janela de impressão, escolha "Salvar como PDF". */
export default function BotaoPdf({ texto }: { texto: string }) {
  return (
    <button type="button" className="btn primary" onClick={() => window.print()}>
      <Baixar />{texto}
    </button>
  );
}
