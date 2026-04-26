export type Locale = 'es-MX' | 'pt-BR' | 'es-ES';

export type FiguraId = 1 | 2 | 3 | 4 | 5;

export type PlanoTipo = 'free' | 'trial' | 'mensal' | 'trimestral' | 'semestral';
export type AssinaturaStatus = 'ativa' | 'cancelada' | 'expirada' | 'pausada' | 'em_atraso';

export type Theme = 'light' | 'dark' | 'system';

export type ContextoResposta =
  | 'diagnostico'
  | 'pratica_livre'
  | 'pratica_modulo'
  | 'simulado'
  | 'revisao_erros';

export type Plataforma = 'ios' | 'android' | 'web';

export interface Figura {
  id: FiguraId;
  codigo: string;
  nome: string;
  serie?: string;
  descricao: string;
  perfilProfissional?: string;
  dificuldade: 1 | 2 | 3 | 4 | 5;
}

export interface Modulo {
  id: string;
  figuraId: FiguraId;
  codigo: string;
  nome: string;
  descricao?: string;
  pesoExame: number;
  ordem: number;
}

export interface Questao {
  id: string;
  moduloId: string;
  enunciado: string;
  alternativas: string[];
  respostaCorreta: 0 | 1 | 2 | 3;
  explicacao?: string;
  dificuldade: 1 | 2 | 3 | 4 | 5;
  tags: string[];
}

export interface RespostaUsuario {
  id: string;
  userId: string;
  questaoId: string;
  moduloId: string;
  alternativaEscolhida: 0 | 1 | 2 | 3;
  correta: boolean;
  tempoSegundos?: number;
  contexto: ContextoResposta;
  tentativaSimuladoId?: string;
  marcadaRevisao: boolean;
  favorita: boolean;
  createdAt: string;
}

export interface Simulado {
  id: string;
  figuraId: FiguraId;
  numero: number;
  nome: string;
  dificuldade: 'facil' | 'intermediario' | 'dificil';
  numQuestoes: number;
  tempoMinutos: number;
  premiumOnly: boolean;
  questoesIds: string[];
}

export interface TentativaSimulado {
  id: string;
  userId: string;
  simuladoId: string;
  iniciadoEm: string;
  finalizadoEm?: string;
  scoreAmib?: number;
  acertos?: number;
  totalQuestoes: number;
  tempoTotalSegundos?: number;
  aprovado?: boolean;
  breakdownModulo?: Record<string, { acertos: number; total: number }>;
  status: 'em_andamento' | 'concluido' | 'abandonado';
}

export interface DiagnosticoResultado {
  scoreGeral: number;
  scoresPorModulo: Record<string, number>;
  classificacao: 'iniciante' | 'intermediario' | 'avancado';
  probabilidadeAprovacao: number;
  semanasEstimadas: number;
}

export interface RoadmapSemana {
  numero: number;
  inicio: string;
  fim: string;
  tipo: 'estudo' | 'simulado_intermediario' | 'revisao' | 'simulado_final';
  modulosAlvo: string[];
  metaQuestoes: number;
  metaTempoMinutos: number;
}

export interface Roadmap {
  id: string;
  userId: string;
  figuraId: FiguraId;
  dataExame: string;
  horasDia: number;
  diagnosticoScoreGeral: number;
  diagnosticoScoresModulo: Record<string, number>;
  metaDiariaQuestoes: number;
  semanas: RoadmapSemana[];
  ativo: boolean;
  versao: number;
}

export interface PerfilUsuario {
  id: string;
  email: string;
  fullName?: string;
  avatarUrl?: string;
  figuraAtivaId?: FiguraId;
  dataExame?: string;
  horasDia?: number;
  onboardingCompleted: boolean;
  diagnosticoCompleted: boolean;
  locale: Locale;
  theme: Theme;
}

export interface Assinatura {
  userId: string;
  plano: PlanoTipo;
  status: AssinaturaStatus;
  trialUsed: boolean;
  iniciadoEm?: string;
  expiraEm?: string;
  proximaCobranca?: string;
  precoMxn?: number;
}

// Eventos analíticos tipados (single source of truth)
export type EventoAnalytics =
  | { evento: 'app_opened'; propriedades: { plataforma: Plataforma } }
  | { evento: 'sign_up_completed'; propriedades: { metodo: 'apple' | 'google' | 'email' } }
  | { evento: 'onboarding_started'; propriedades: { figuraId: FiguraId } }
  | { evento: 'onboarding_completed'; propriedades: { figuraId: FiguraId; diasAteExame: number } }
  | {
      evento: 'question_answered';
      propriedades: {
        questaoId: string;
        moduloId: string;
        correta: boolean;
        tempoSegundos: number;
        contexto: ContextoResposta;
      };
    }
  | { evento: 'simulado_started'; propriedades: { simuladoId: string } }
  | { evento: 'simulado_completed'; propriedades: { simuladoId: string; scoreAmib: number; aprovado: boolean } }
  | { evento: 'paywall_viewed'; propriedades: { gatilho: string } }
  | { evento: 'trial_activated'; propriedades: Record<string, never> }
  | { evento: 'subscription_started'; propriedades: { plano: Exclude<PlanoTipo, 'free' | 'trial'> } }
  | { evento: 'subscription_cancelled'; propriedades: { motivo?: string } }
  | { evento: 'error_reported'; propriedades: { questaoId: string; motivo: string } };
