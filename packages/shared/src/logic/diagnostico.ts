import type { DiagnosticoResultado, Modulo, Questao } from '../types';
import { ZONA_APROVACAO_PCT } from '../constants';

/**
 * Estado do diagnóstico adaptativo.
 * Para cada módulo, mantemos a dificuldade atual (1-5).
 * Acerto sobe a dificuldade, erro desce.
 */
export interface DiagnosticoEstado {
  moduloId: string;
  dificuldadeAtual: 1 | 2 | 3 | 4 | 5;
  acertos: number;
  erros: number;
  questoesPorModulo: number; // alvo (default 3)
}

const QUESTOES_POR_MODULO_DEFAULT = 3;

export function iniciarDiagnostico(modulos: Modulo[]): DiagnosticoEstado[] {
  return modulos.map((m) => ({
    moduloId: m.id,
    dificuldadeAtual: 3,
    acertos: 0,
    erros: 0,
    questoesPorModulo: QUESTOES_POR_MODULO_DEFAULT,
  }));
}

export function selecionarProximaQuestao(
  estado: DiagnosticoEstado,
  pool: Questao[],
): Questao | null {
  const candidatas = pool
    .filter((q) => q.moduloId === estado.moduloId)
    .filter((q) => q.dificuldade === estado.dificuldadeAtual);

  if (candidatas.length === 0) {
    // Fallback: dificuldade mais próxima
    const ordenadas = pool
      .filter((q) => q.moduloId === estado.moduloId)
      .sort(
        (a, b) =>
          Math.abs(a.dificuldade - estado.dificuldadeAtual) -
          Math.abs(b.dificuldade - estado.dificuldadeAtual),
      );
    return ordenadas[0] ?? null;
  }
  return candidatas[Math.floor(Math.random() * candidatas.length)] ?? null;
}

export function registrarResposta(
  estado: DiagnosticoEstado,
  acertou: boolean,
): DiagnosticoEstado {
  const novaDif = acertou
    ? Math.min(5, estado.dificuldadeAtual + 1)
    : Math.max(1, estado.dificuldadeAtual - 1);
  return {
    ...estado,
    dificuldadeAtual: novaDif as DiagnosticoEstado['dificuldadeAtual'],
    acertos: estado.acertos + (acertou ? 1 : 0),
    erros: estado.erros + (acertou ? 0 : 1),
  };
}

export function moduloConcluido(estado: DiagnosticoEstado): boolean {
  return estado.acertos + estado.erros >= estado.questoesPorModulo;
}

/**
 * Calcula score do módulo (0-100) a partir das respostas e dificuldades enfrentadas.
 * Pondera acertos pela dificuldade da questão.
 */
export function scoreModulo(estado: DiagnosticoEstado): number {
  const total = estado.acertos + estado.erros;
  if (total === 0) return 0;
  // Heurística: acertos / total, com bônus pela dificuldade final atingida
  const taxaAcerto = estado.acertos / total;
  const bonusDificuldade = (estado.dificuldadeAtual - 3) * 5; // ±10
  return Math.max(0, Math.min(100, Math.round(taxaAcerto * 100 + bonusDificuldade)));
}

export function consolidarDiagnostico(
  estados: DiagnosticoEstado[],
  modulosPorPeso: Record<string, number>,
  diasAteExame: number | null,
): DiagnosticoResultado {
  const scoresPorModulo: Record<string, number> = {};
  let scoreGeralPonderado = 0;
  let pesoTotal = 0;

  for (const e of estados) {
    const score = scoreModulo(e);
    scoresPorModulo[e.moduloId] = score;
    const peso = modulosPorPeso[e.moduloId] ?? 1;
    scoreGeralPonderado += score * peso;
    pesoTotal += peso;
  }

  const scoreGeral = pesoTotal > 0 ? Math.round(scoreGeralPonderado / pesoTotal) : 0;

  const classificacao: DiagnosticoResultado['classificacao'] =
    scoreGeral < 40 ? 'iniciante' : scoreGeral < 70 ? 'intermediario' : 'avancado';

  // Probabilidade de aprovação: heurística logística simples ancorada em zona 75
  const probabilidadeAprovacao = Math.max(
    0,
    Math.min(95, Math.round(50 + (scoreGeral - ZONA_APROVACAO_PCT) * 1.5)),
  );

  // Tempo estimado: ~ 1 semana para cada 5 pontos abaixo de 75
  const deficit = Math.max(0, ZONA_APROVACAO_PCT - scoreGeral);
  const semanasEstimadas = Math.max(2, Math.ceil(deficit / 5));

  return {
    scoreGeral,
    scoresPorModulo,
    classificacao,
    probabilidadeAprovacao,
    semanasEstimadas: diasAteExame ? Math.min(semanasEstimadas, Math.ceil(diasAteExame / 7)) : semanasEstimadas,
  };
}
