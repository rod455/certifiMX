export const FIGURAS_AMIB = [
  {
    id: 1,
    codigo: 'F1',
    nome: 'Promotor de Fondos de Inversión',
    serie: 'Serie 100',
    descricao: 'Comercialización de fondos de inversión a clientes minoristas.',
    perfilProfissional: 'Asesor financiero, ejecutivo de banca patrimonial.',
    dificuldade: 2,
  },
  {
    id: 2,
    codigo: 'F2',
    nome: 'Promotor de Valores',
    serie: 'Serie 200',
    descricao: 'Promoción y operación de valores en mercado bursátil.',
    perfilProfissional: 'Promotor de casa de bolsa, asesor de inversiones.',
    dificuldade: 3,
  },
  {
    id: 3,
    codigo: 'F3',
    nome: 'Asesor en Estrategias de Inversión',
    serie: 'Serie 210',
    descricao: 'Asesoría avanzada con estrategias y derivados.',
    perfilProfissional: 'Wealth manager, asesor de carteras complejas.',
    dificuldade: 4,
  },
  {
    id: 4,
    codigo: 'F4',
    nome: 'Operador Bursátil',
    serie: 'Serie 300',
    descricao: 'Operación directa en piso de remates y sistemas electrónicos.',
    perfilProfissional: 'Trader institucional, operador de mesa.',
    dificuldade: 5,
  },
  {
    id: 5,
    codigo: 'F5',
    nome: 'Operador de Mercado de Dinero',
    serie: 'Serie 400',
    descricao: 'Operación de instrumentos de deuda y mercado de dinero.',
    perfilProfissional: 'Operador de tesorería, mesa de dinero.',
    dificuldade: 5,
  },
] as const;

export type FiguraId = (typeof FIGURAS_AMIB)[number]['id'];

export const PRECOS_MXN = {
  mensal: 149,
  trimestral: 399,
  semestral: 699,
} as const;

export const TRIAL_DIAS = 7;

export const LIMITES_FREE = {
  questoesPorDia: 30,
  simuladosPorSemana: 1,
} as const;

export const SIMULADO_AMIB = {
  numeroQuestoes: 130,
  tempoMinutos: 180,
  scoreMin: 200,
  scoreMax: 1100,
  scoreAprovacao: 600,
} as const;

export const ZONA_APROVACAO_PCT = 75;

export const TERMOMETRO_FAIXAS = {
  verde: 75,
  amarelo: 60,
} as const;
