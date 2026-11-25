'use client';

import { useState } from 'react';

export default function CopiarEmail({ email }: { email: string }) {
  const [aviso, setAviso] = useState('');

  async function copiar() {
    try {
      await navigator.clipboard.writeText(email);
      setAviso('E-mail copiado.');
      setTimeout(() => setAviso(''), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="copyrow">
      <button className="btn" type="button" onClick={copiar}>Copiar e-mail</button>
      <span className="live" role="status" aria-live="polite">{aviso}</span>
    </div>
  );
}
