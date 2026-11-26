import type { Academico, Disciplina } from '@/lib/tipos';

/** Atalho: nome em inglês, nome em português e carga horária. */
const d = (en: string, pt: string, horas: number): Disciplina => ({ nome: { en, pt }, horas });

/**
 * Disciplinas concluídas (aba Academics), conforme o histórico da UFRN.
 * A página mostra só a situação ("Aprovado" ou "Dispensado"); notas não são guardadas aqui.
 * Disciplinas trancadas ou não concluídas ficam de fora.
 */
export const academico: Academico = {
  rascunho: false,
  inicio: '2022-08',
  fim: '2026-07',
  semestres: [
    {
      periodo: '2022.2',
      disciplinas: [
        d('Cell and Molecular Biology', 'Biologia Celular e Molecular', 60),
        d('Genetics', 'Genética', 45),
        d('Introduction to Pharmacy', 'Introdução à Farmácia', 30),
        d('Human Embryology for Pharmacy', 'Embriologia Humana para Farmácia', 30),
        d('Histology', 'Histologia', 60),
        d('Human Anatomy for Pharmacy', 'Anatomia Humana para Farmácia', 60),
        d('General and Inorganic Chemistry', 'Química Geral e Inorgânica', 60),
      ],
    },
    {
      periodo: '2023.1',
      disciplinas: [
        d('Fundamentals of Parasitology, Microbiology and Immunology', 'Fundamentos de Parasitologia, Microbiologia e Imunologia', 120),
        d('Physiology', 'Fisiologia', 90),
        d('Principles of Biopharmaceutics and Pharmacokinetics', 'Princípios de Biofarmácia e Farmacocinética', 45),
        d('Physical Chemistry for Pharmaceutical Sciences', 'Fundamentos de Físico-Química para as Ciências Farmacêuticas', 60),
        d('Pharmacy Internship I', 'Estágio Farmacêutico I', 45),
        d('Principles of Organic Chemistry', 'Princípios de Química Orgânica', 60),
        d('Principles of Analytical Chemistry', 'Princípios de Química Analítica', 60),
      ],
    },
    {
      periodo: '2023.2',
      disciplinas: [
        d('Pharmacy Internship II', 'Estágio Farmacêutico II', 60),
        d('Pharmacodynamics', 'Farmacodinâmica', 60),
        d('Biochemistry', 'Bioquímica', 120),
        d('Public Health', 'Saúde Pública', 60),
        d('Business Management for Pharmacies and Drugstores', 'Gestão Empresarial em Farmácia e Drogaria', 30),
        d('Pharmacognosy', 'Farmacognosia', 90),
        d('Medicinal Chemistry I', 'Química Farmacêutica I', 60),
        d('General Pathology for Pharmacy', 'Patologia Geral para Farmácia', 45),
      ],
    },
    {
      periodo: '2024.1',
      disciplinas: [
        d('Toxicology', 'Toxicologia', 120),
        d('Food Science (Bromatology)', 'Bromatologia', 60),
        d('Applied Pharmacology', 'Farmacologia Aplicada', 120),
        d('Enzymology', 'Enzimologia', 60),
        d('Instrumental Methods in Drug Analysis', 'Métodos Instrumentais Aplicados à Análise de Medicamentos', 45),
        d('Medicinal Chemistry II', 'Química Farmacêutica II', 60),
      ],
    },
    {
      periodo: '2024.2',
      disciplinas: [
        d('Clinical Biochemistry', 'Bioquímica Clínica', 90),
        d('Pharmacy Management', 'Gerenciamento Farmacêutico', 60),
        d('Homeopathic Pharmaceutics', 'Farmacotécnica Homeopática', 60),
        d('Pharmacy Ethics and Law', 'Deontologia e Legislação Farmacêutica', 30),
        d('Pharmaceutical Services', 'Assistência Farmacêutica', 45),
        d('Pharmaceutics', 'Farmacotécnica', 135),
        d('Pharmacy Internship III', 'Estágio Farmacêutico III', 45),
      ],
    },
    {
      periodo: '2025.1',
      disciplinas: [
        d('Applied Molecular Biology', 'Biologia Molecular Aplicada', 60),
        d('Clinical Hematology', 'Hematologia Clínica', 90),
        d('Clinical Microbiology', 'Microbiologia Clínica', 90),
        d('Clinical Parasitology', 'Parasitologia Clínica', 90),
        d('Topics in Oncology for Pharmacy', 'Tópicos de Oncologia para Farmácia', 45),
      ],
    },
    {
      periodo: '2025.2',
      disciplinas: [
        d('Clinical Cytology', 'Citologia Clínica', 60),
        d('Clinical Immunology', 'Imunologia Clínica', 90),
        d('Cosmetics', 'Cosméticos', 60),
        d('Pharmaceutical Technology', 'Tecnologia Farmacêutica', 90),
        d('Drug Quality Control', 'Controle de Qualidade de Medicamentos', 90),
        d('Drug Manufacturing', 'Produção de Medicamentos', 45),
        d('Hospital Pharmacy', 'Farmácia Hospitalar', 60),
      ],
    },
    {
      periodo: '2026.1',
      disciplinas: [
        d('Quality Control in the Food Industry', 'Controle de Qualidade na Indústria de Alimentos', 60),
        d('Management and Entrepreneurship in Health', 'Gestão e Empreendedorismo na Saúde', 60),
        d('Computational Thinking', 'Pensamento Computacional', 60),
        d('Pharmacy Internship V', 'Estágio Farmacêutico V', 300),
        d('Pharmacy Internship VI.A', 'Estágio Farmacêutico VI.A', 150),
        d('Pharmacy Internship VI.B', 'Estágio Farmacêutico VI.B', 150),
        d('Academic Training Activities', 'Atividades de Formação Acadêmica', 180),
        d('Undergraduate Thesis', 'Trabalho de Conclusão de Curso', 10),
      ],
    },
    {
      // sem período letivo: componente aproveitado
      disciplinas: [{ ...d('Pharmacy Internship IV', 'Estágio Farmacêutico IV', 90), situacao: 'dispensado' }],
    },
  ],
};
