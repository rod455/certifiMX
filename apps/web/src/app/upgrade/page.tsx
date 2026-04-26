import Link from 'next/link';
import { redirect } from 'next/navigation';
import { PRECOS_MXN, TRIAL_DIAS } from '@certifimx/shared';
import { getSession } from '@/lib/premium-gate';

export default async function UpgradePage() {
  const session = await getSession();
  if (!session.authenticated) redirect('/login?next=/upgrade');
  if (session.premium) redirect('/dashboard');

  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <h1>Desbloquea CertifiMX Premium en web</h1>
      <p className="muted">
        La versión web es exclusiva para suscriptores. Empieza con {TRIAL_DIAS} días gratis.
      </p>

      <div className="grid grid-3" style={{ marginTop: 24 }}>
        <div className="card">
          <div className="muted">Mensual</div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>MXN${PRECOS_MXN.mensal}</div>
          <button className="btn secondary" style={{ marginTop: 12, width: '100%' }}>
            Elegir mensual
          </button>
        </div>
        <div className="card">
          <div className="muted">Trimestral · -11%</div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>MXN${PRECOS_MXN.trimestral}</div>
          <button className="btn secondary" style={{ marginTop: 12, width: '100%' }}>
            Elegir trimestral
          </button>
        </div>
        <div className="card" style={{ borderColor: 'var(--primary)', borderWidth: 2 }}>
          <div className="muted">Semestral · -22%</div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>MXN${PRECOS_MXN.semestral}</div>
          <span className="badge success">Más popular</span>
          <button className="btn" style={{ marginTop: 12, width: '100%' }}>
            Elegir semestral
          </button>
        </div>
      </div>

      <p className="muted" style={{ marginTop: 24, fontSize: 13 }}>
        Cobro vía MercadoPago. Cancela cuando quieras desde tu cuenta.
      </p>

      <p style={{ marginTop: 16 }}>
        <Link href="/login">← Volver a iniciar sesión</Link>
      </p>
    </div>
  );
}
