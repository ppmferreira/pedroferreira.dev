import type { NextConfig } from 'next';

const config: NextConfig = {
  // gera um site estático em out/, que funciona na Vercel, na Hostinger ou em qualquer servidor
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // cada idioma tem o próprio layout raiz, então a página 404 é única (src/app/global-not-found.tsx)
  experimental: { globalNotFound: true },
};

export default config;
