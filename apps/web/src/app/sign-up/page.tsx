'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getSupabaseBrowser } from '@/lib/supabase-browser';

export default function SignUpPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const supabase = getSupabaseBrowser();
    const { error } = await supabase.auth.signUp({ email, password });
    setSubmitting(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push('/upgrade');
  }

  return (
    <div className="container" style={{ maxWidth: 420 }}>
      <h1>Crear cuenta</h1>
      <p className="muted">
        El acceso web requiere suscripción premium. Después del registro te llevamos a
        activar tu prueba gratuita.
      </p>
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
          placeholder="Contraseña (mín. 8 caracteres)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />
        {error && <div style={{ color: 'var(--danger)' }}>{error}</div>}
        <button className="btn" disabled={submitting}>
          {submitting ? 'Creando…' : 'Crear cuenta'}
        </button>
        <Link href="/login" className="muted" style={{ textAlign: 'center' }}>
          ¿Ya tienes cuenta? Inicia sesión
        </Link>
      </form>
    </div>
  );
}
