import type { Academico } from '@/lib/tipos';

/**
 * Histórico acadêmico (aba Academics).
 *
 * OS DADOS ABAIXO SÃO FICTÍCIOS, só para mostrar o desenho da página. Com `rascunho: true`
 * eles aparecem no `npm run dev` e não vão para o site publicado.
 * Troque pelo seu histórico (SIGAA) e mude para `rascunho: false`.
 */
export const academico: Academico = {
  rascunho: true,
  inicio: '2022-03',
  fim: '2026-12',
  semestres: [
    [
      { nome: { en: 'Example course A', pt: 'Disciplina de exemplo A' }, horas: 60, modalidade: 'presencial', nota: 8.5, ementa: { en: 'Short description of the course.', pt: 'Ementa resumida da disciplina.' } },
      { nome: { en: 'Example course B', pt: 'Disciplina de exemplo B' }, horas: 45, modalidade: 'hibrida', nota: 9.2 },
      { nome: { en: 'Example course C', pt: 'Disciplina de exemplo C' }, horas: 90, modalidade: 'presencial', nota: 7.8 },
    ],
    [
      { nome: { en: 'Example course D', pt: 'Disciplina de exemplo D' }, horas: 60, modalidade: 'remota', nota: 9.0 },
      { nome: { en: 'Example course E', pt: 'Disciplina de exemplo E' }, horas: 75, modalidade: 'presencial' },
    ],
  ],
};
