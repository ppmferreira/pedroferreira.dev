'use client';

import { useEffect, useState } from 'react';
import { useIdioma } from './ProvedorIdioma';

export default function Rodape() {
  const { t } = useIdioma();
  const [ano, setAno] = useState(2026);
  useEffect(() => setAno(new Date().getFullYear()), []);
  return (
    <footer>
      <div className="wrap">© {ano} Pedro Paulo de Melo Ferreira · {t.site.rodape}</div>
    </footer>
  );
}
