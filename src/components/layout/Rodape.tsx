'use client';

import { useIdioma } from './ProvedorIdioma';

export default function Rodape() {
  const { t } = useIdioma();
  return (
    <footer>
      <div className="wrap">© 2026 Pedro Paulo de Melo Ferreira · {t.site.rodape}</div>
    </footer>
  );
}
