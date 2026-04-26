import type { Assinatura } from '../types';
import { LIMITES_FREE } from '../constants';

export function isPremium(assinatura: Assinatura | null | undefined): boolean {
  if (!assinatura) return false;
  if (assinatura.status !== 'ativa') return false;
  if (assinatura.plano === 'free') return false;
  if (assinatura.expiraEm && new Date(assinatura.expiraEm) <= new Date()) return false;
  return true;
}

export function podeResponderQuestao(opts: {
  assinatura: Assinatura | null | undefined;
  questoesHoje: number;
}): boolean {
  if (isPremium(opts.assinatura)) return true;
  return opts.questoesHoje < LIMITES_FREE.questoesPorDia;
}

export function podeIniciarSimulado(opts: {
  assinatura: Assinatura | null | undefined;
  simuladosNaSemana: number;
}): boolean {
  if (isPremium(opts.assinatura)) return true;
  return opts.simuladosNaSemana < LIMITES_FREE.simuladosPorSemana;
}

export function podeAcessarWeb(assinatura: Assinatura | null | undefined): boolean {
  return isPremium(assinatura);
}
