import { getSupabaseServer } from './supabase-server';
import type { Assinatura } from '@certifimx/shared';
import { isPremium } from '@certifimx/shared';

export interface SessionInfo {
  authenticated: boolean;
  premium: boolean;
  userId?: string;
  email?: string;
  assinatura?: Assinatura;
}

/**
 * Web é premium-only. Use esta função em layouts/pages para gate.
 * Retorna info; chamadores decidem como redirecionar (login vs paywall).
 */
export async function getSession(): Promise<SessionInfo> {
  const supabase = getSupabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { authenticated: false, premium: false };

  const { data: row } = await supabase
    .from('assinaturas')
    .select('user_id, plano, status, trial_used, iniciado_em, expira_em, proxima_cobranca, preco_mxn')
    .eq('user_id', user.id)
    .maybeSingle();

  const assinatura: Assinatura | undefined = row
    ? {
        userId: row.user_id,
        plano: row.plano,
        status: row.status,
        trialUsed: row.trial_used,
        iniciadoEm: row.iniciado_em ?? undefined,
        expiraEm: row.expira_em ?? undefined,
        proximaCobranca: row.proxima_cobranca ?? undefined,
        precoMxn: row.preco_mxn ?? undefined,
      }
    : undefined;

  return {
    authenticated: true,
    premium: isPremium(assinatura),
    userId: user.id,
    email: user.email ?? undefined,
    assinatura,
  };
}
