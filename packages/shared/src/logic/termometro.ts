import { TERMOMETRO_FAIXAS } from '../constants';

export type FaixaTermometro = 'verde' | 'amarelo' | 'vermelho';

export function faixaPorScore(score: number): FaixaTermometro {
  if (score >= TERMOMETRO_FAIXAS.verde) return 'verde';
  if (score >= TERMOMETRO_FAIXAS.amarelo) return 'amarelo';
  return 'vermelho';
}

export interface TermometroInput {
  /** taxa de acerto recente por módulo (0..1) */
  taxasPorModulo: Record<string, number>;
  /** peso oficial AMIB por módulo (somatório livre) */
  pesosPorModulo: Record<string, number>;
  /** score AMIB do simulado mais recente, se houver (200..1100) */
  scoreSimuladoRecente?: number;
}

export function calcularTermometro(input: TermometroInput): {
  score: number;
  faixa: FaixaTermometro;
} {
  const moduloIds = Object.keys(input.taxasPorModulo);
  if (moduloIds.length === 0) return { score: 0, faixa: 'vermelho' };

  let somaPonderada = 0;
  let somaPesos = 0;
  const taxas: number[] = [];

  for (const id of moduloIds) {
    const taxa = input.taxasPorModulo[id] ?? 0;
    const peso = input.pesosPorModulo[id] ?? 1;
    somaPonderada += taxa * peso;
    somaPesos += peso;
    taxas.push(taxa);
  }

  let score = somaPesos > 0 ? (somaPonderada / somaPesos) * 100 : 0;

  // Ajuste por simulado mais recente (peso 2x na média)
  if (typeof input.scoreSimuladoRecente === 'number') {
    const normalizado = ((input.scoreSimuladoRecente - 200) / 900) * 100;
    score = (score + normalizado * 2) / 3;
  }

  // Penalidade por inconsistência: stddev em pontos percentuais
  const media = taxas.reduce((s, t) => s + t, 0) / taxas.length;
  const variance = taxas.reduce((s, t) => s + (t - media) ** 2, 0) / taxas.length;
  const stddev = Math.sqrt(variance) * 100;
  const penalidade = Math.min(stddev / 5, 10);
  score = Math.max(0, score - penalidade);

  const arredondado = Math.round(score * 10) / 10;
  return { score: arredondado, faixa: faixaPorScore(arredondado) };
}
