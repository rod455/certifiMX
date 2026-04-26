import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/premium-gate';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session.authenticated) redirect('/login?next=/dashboard');
  if (!session.premium) redirect('/upgrade');

  return (
    <div>
      <nav className="nav">
        <Link href="/dashboard" className="brand">CertifiMX</Link>
        <div className="nav-links">
          <Link href="/dashboard">Inicio</Link>
          <Link href="/dashboard/praticar">Practicar</Link>
          <Link href="/dashboard/simulados">Simulados</Link>
          <Link href="/dashboard/progreso">Progreso</Link>
          <Link href="/dashboard/cuenta">Cuenta</Link>
        </div>
      </nav>
      {children}
    </div>
  );
}
