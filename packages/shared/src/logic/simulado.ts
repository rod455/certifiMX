import { SIMULADO_AMIB } from '../constants';

/**
 * Converte taxa de acerto (0..1) para escala oficial AMIB (200-1100).
 * Aprovação mínima: 600.
 * 50% de acertos ≈ 600. Mapping linear simplificado.
 */
export function taxaParaScoreAmib(taxaAcerto: number): number {
  const t = Math.max(0, Math.min(1, taxaAcerto));
  const score = SIMULADO_AMIB.scoreMin + t * (SIMULADO_AMIB.scoreMax - SIMULADO_AMIB.scoreMin);
  return Math.round(score);
}

export function aprovado(scoreAmib: number): boolean {
  return scoreAmib >= SIMULADO_AMIB.scoreAprovacao;
}

export interface BreakdownModulo {
  moduloId: string;
  acertos: number;
  total: number;
  taxa: number;
  dentroZonaAprovacao: boolean;
}

export function calcularBreakdown(
  respostas: Array<{ moduloId: string; correta: boolean }>,
  zonaAprovacaoPct: number = 60,
): BreakdownModulo[] {
  const map = new Map<string, { acertos: number; total: number }>();
  for (const r of respostas) {
    const cur = map.get(r.moduloId) ?? { acertos: 0, total: 0 };
    cur.total += 1;
    if (r.correta) cur.acertos += 1;
    map.set(r.moduloId, cur);
  }
  return [...map.entries()].map(([moduloId, v]) => ({
    moduloId,
    acertos: v.acertos,
    total: v.total,
    taxa: v.total > 0 ? v.acertos / v.total : 0,
    dentroZonaAprovacao: v.total > 0 && v.acertos / v.total >= zonaAprovacaoPct / 100,
  }));
}
