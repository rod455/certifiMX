import type { DiagnosticoResultado, FiguraId, Modulo, RoadmapSemana } from '../types';
import { ZONA_APROVACAO_PCT } from '../constants';

export interface GerarRoadmapInput {
  figuraId: FiguraId;
  modulos: Modulo[];
  diagnostico: DiagnosticoResultado;
  dataExame: Date;
  hoje?: Date;
  horasDia: number;
}

export interface GerarRoadmapOutput {
  semanas: RoadmapSemana[];
  metaDiariaQuestoes: number;
  totalSemanas: number;
}

const QUESTOES_POR_HORA = 25; // ritmo médio de prática
const SIMULADO_INTERVALO_SEMANAS = 4;
const SEMANAS_REVISAO_FINAL = 2;

function startOfDay(d: Date): Date {
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  return c;
}

function addDays(d: Date, days: number): Date {
  const c = new Date(d);
  c.setDate(c.getDate() + days);
  return c;
}

function toIsoDate(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Gera plano semanal personalizado.
 * Distribui módulos pelas semanas iniciais priorizando os de maior déficit
 * (déficit = (75 - score) * peso). Reserva últimas N semanas para revisão.
 * Posiciona simulados intermediários a cada 3-4 semanas.
 */
export function gerarRoadmap(input: GerarRoadmapInput): GerarRoadmapOutput {
  const hoje = startOfDay(input.hoje ?? new Date());
  const exame = startOfDay(input.dataExame);
  const diasTotais = Math.max(14, Math.round((exame.getTime() - hoje.getTime()) / 86400000));
  const totalSemanas = Math.max(2, Math.ceil(diasTotais / 7));

  const semanasEstudo = Math.max(1, totalSemanas - SEMANAS_REVISAO_FINAL);

  // calcula déficit por módulo
  type ModuloComDeficit = Modulo & { score: number; deficit: number };
  const modulosComDeficit: ModuloComDeficit[] = input.modulos
    .map((m) => {
      const score = input.diagnostico.scoresPorModulo[m.id] ?? 0;
      const deficit = Math.max(0, ZONA_APROVACAO_PCT - score) * m.pesoExame;
      return { ...m, score, deficit };
    })
    .sort((a, b) => b.deficit - a.deficit);

  const semanas: RoadmapSemana[] = [];
  let semanaInicio = hoje;

  for (let i = 0; i < totalSemanas; i++) {
    const inicio = semanaInicio;
    const fim = addDays(inicio, 6);
    const numero = i + 1;
    const semanasRestantes = totalSemanas - i;

    let tipo: RoadmapSemana['tipo'] = 'estudo';
    let modulosAlvo: string[] = [];

    if (semanasRestantes === 1) {
      tipo = 'simulado_final';
    } else if (semanasRestantes <= SEMANAS_REVISAO_FINAL) {
      tipo = 'revisao';
      modulosAlvo = modulosComDeficit.slice(0, 3).map((m) => m.id);
    } else if (numero > 1 && numero % SIMULADO_INTERVALO_SEMANAS === 0) {
      tipo = 'simulado_intermediario';
      modulosAlvo = modulosComDeficit.slice(0, 2).map((m) => m.id);
    } else {
      // Distribui 1-2 módulos prioritários por semana de estudo
      const idx = (numero - 1) % Math.max(1, modulosComDeficit.length);
      const primario = modulosComDeficit[idx];
      const secundario = modulosComDeficit[(idx + 1) % modulosComDeficit.length];
      modulosAlvo = [primario, secundario].filter(Boolean).map((m) => m!.id);
    }

    const horasSemana = input.horasDia * 7;
    const metaQuestoes = Math.round(horasSemana * QUESTOES_POR_HORA);

    semanas.push({
      numero,
      inicio: toIsoDate(inicio),
      fim: toIsoDate(fim),
      tipo,
      modulosAlvo,
      metaQuestoes,
      metaTempoMinutos: Math.round(horasSemana * 60),
    });

    semanaInicio = addDays(inicio, 7);
  }

  const metaDiariaQuestoes = Math.max(10, Math.round(input.horasDia * QUESTOES_POR_HORA));

  return { semanas, metaDiariaQuestoes, totalSemanas };
}
