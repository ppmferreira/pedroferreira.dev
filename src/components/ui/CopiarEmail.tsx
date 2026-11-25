'use client';

import { useState } from 'react';
import { useIdioma } from '../layout/ProvedorIdioma';

export default function CopiarEmail({ email }: { email: string }) {
  const { t } = useIdioma();
  const [aviso, setAviso] = useState('');

  async function copiar() {
    try {
      await navigator.clipboard.writeText(email);
      setAviso(t.contato.copiado);
      setTimeout(() => setAviso(''), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="copyrow">
      <button className="btn" type="button" onClick={copiar}>{t.contato.copiar}</button>
      <span className="live" role="status" aria-live="polite">{aviso}</span>
    </div>
  );
}
