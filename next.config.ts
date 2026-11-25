import type { NextConfig } from 'next';

const config: NextConfig = {
  // gera um site estático em out/, que funciona na Vercel, na Hostinger ou em qualquer servidor
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
