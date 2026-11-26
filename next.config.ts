import type { NextConfig } from 'next';

const config: NextConfig = {
  // gera um site estático em out/, que funciona na Vercel, na Hostinger ou em qualquer servidor
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // permite abrir o npm run dev pelo celular, na mesma rede (http://IP-do-computador:3002)
  allowedDevOrigins: ['192.168.*.*'],
  // página 404 única, sempre em inglês (src/app/global-not-found.tsx)
  experimental: { globalNotFound: true },
};

export default config;
