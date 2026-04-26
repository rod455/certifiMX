import { getSession } from '@/lib/premium-gate';

export default async function DashboardHome() {
  const session = await getSession();
  return (
    <div className="container">
      <h1>Bienvenido</h1>
      <p className="muted">{session.email}</p>

      <div className="grid grid-3" style={{ marginTop: 24 }}>
        <div className="card">
          <div className="muted">Tu meta de hoy</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 6 }}>0 / 30 preguntas</div>
        </div>
        <div className="card">
          <div className="muted">Termómetro de preparación</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 6 }}>—</div>
        </div>
        <div className="card">
          <div className="muted">Racha</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 6 }}>0 días</div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <h3 style={{ marginTop: 0 }}>Tu plan de la semana</h3>
        <p className="muted">
          Aún no se generó tu plan. Completa el diagnóstico inicial desde la app móvil para
          que aparezca tu roadmap personalizado aquí.
        </p>
      </div>
    </div>
  );
}
