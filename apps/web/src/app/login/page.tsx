'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { getSupabaseBrowser } from '@/lib/supabase-browser';

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next') ?? '/dashboard';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const supabase = getSupabaseBrowser();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setSubmitting(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push(next);
  }

  return (
    <form onSubmit={onSubmit} className="grid" style={{ marginTop: 16 }}>
      <input
        className="input"
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        className="input"
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {error && <div style={{ color: 'var(--danger)' }}>{error}</div>}
      <button className="btn" disabled={submitting}>
        {submitting ? 'Entrando…' : 'Entrar'}
      </button>
      <Link href="/sign-up" className="muted" style={{ textAlign: 'center' }}>
        ¿No tienes cuenta? Crea una
      </Link>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="container" style={{ maxWidth: 420 }}>
      <h1>Iniciar sesión</h1>
      <p className="muted">La web es exclusiva para suscriptores premium.</p>
      <Suspense fallback={<div className="muted" style={{ marginTop: 16 }}>Cargando…</div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
