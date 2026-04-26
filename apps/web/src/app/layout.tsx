import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CertifiMX — Premium',
  description: 'Tu camino a la certificación AMIB. Acceso premium en web.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}
