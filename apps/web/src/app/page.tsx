import Link from 'next/link';
import { FIGURAS_AMIB, PRECOS_MXN } from '@certifimx/shared';

export default function LandingPage() {
  return (
    <div>
      <nav className="nav">
        <span className="brand">CertifiMX</span>
        <div className="nav-links">
          <Link href="/login">Iniciar sesión</Link>
          <Link href="/sign-up" className="btn" style={{ padding: '8px 14px' }}>
            Crear cuenta
          </Link>
        </div>
      </nav>

      <section className="container">
        <h1 style={{ fontSize: 44, lineHeight: 1.1, margin: '24px 0 12px' }}>
          Tu camino a la certificación AMIB
        </h1>
        <p className="muted" style={{ fontSize: 18, maxWidth: 720 }}>
          El único producto digital que cubre las cinco figuras AMIB con diagnóstico
          adaptativo y plan de estudio personalizado. Disponible en iOS, Android y web.
        </p>

        <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link href="/sign-up" className="btn">
            Empezar prueba de 7 días
          </Link>
          <Link href="/login" className="btn secondary">
            Ya tengo cuenta
          </Link>
        </div>

        <p className="muted" style={{ marginTop: 12, fontSize: 13 }}>
          La versión web es exclusiva para suscriptores premium. Las apps móviles tienen
          una capa gratuita con publicidad.
        </p>
      </section>

      <section className="container">
        <h2>Cinco figuras, una sola app</h2>
        <div className="grid grid-2" style={{ marginTop: 16 }}>
          {FIGURAS_AMIB.map((f) => (
            <div key={f.id} className="card">
              <div style={{ fontSize: 13, color: 'var(--primary)' }}>
                {f.codigo} · {f.serie}
              </div>
              <h3 style={{ margin: '6px 0' }}>{f.nome}</h3>
              <p className="muted" style={{ margin: 0 }}>{f.descricao}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container">
        <h2>Precios</h2>
        <div className="grid grid-3" style={{ marginTop: 16 }}>
          <div className="card">
            <div className="muted">Mensual</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>MXN${PRECOS_MXN.mensal}</div>
          </div>
          <div className="card">
            <div className="muted">Trimestral</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>MXN${PRECOS_MXN.trimestral}</div>
            <span className="badge warning">-11%</span>
          </div>
          <div className="card" style={{ borderColor: 'var(--primary)', borderWidth: 2 }}>
            <div className="muted">Semestral</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>MXN${PRECOS_MXN.semestral}</div>
            <span className="badge success">-22% · Más popular</span>
          </div>
        </div>
      </section>
    </div>
  );
}
