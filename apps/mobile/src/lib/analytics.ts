import type { EventoAnalytics } from '@certifimx/shared';
import { supabase } from './supabase';

/**
 * Tracking thin wrapper. Insere no espelho local (public.eventos) e
 * pode ser estendido para enviar a Firebase/PostHog em paralelo.
 */
export async function track<E extends EventoAnalytics>(event: E): Promise<void> {
  try {
    await supabase.from('eventos').insert({
      evento: event.evento,
      propriedades: event.propriedades,
      plataforma: 'ios', // TODO: detectar via Platform
      app_version: '0.1.0',
    });
  } catch (err) {
    console.warn('[analytics] track failed', err);
  }
}
