import type { Traduzido } from '@/lib/i18n';
import type { Perfil } from '@/lib/tipos';

/**
 * Conteúdo da página inicial e do currículo, em inglês (en) e português (pt). Altere sempre os dois.
 *
 * Campos opcionais que aparecem assim que você preencher:
 *   ferramentas: troque 'Python' por { nome: 'Python', anos: 3 }
 *   experiencia: link, regime, sobreEmpresa, local, itens
 *   premios:     { vezes: 2, titulo: '...', instituicao: '...', descricao: '...', itens: ['...'] }
 *   idiomas:     { idioma: 'English', nivel: 'Advanced' }
 */
const en: Perfil = {
  nomeCompleto: 'Pedro Paulo de Melo Ferreira',
  local: 'Recife, Brazil',
  sobre: [
    'I am a pharmacist with a degree from <strong>UFRN</strong> and I work with <strong>data, BI and applied AI</strong>. I use data analysis and market intelligence to help the pharmaceutical industry and healthcare make better decisions.',
    'I currently work in <strong>Regulatory Affairs and Quality Assurance</strong> at Plantus, a manufacturer of oils, extracts and sanitizing products. I use Python and AI to organize health regulatory information and show what is pending, what is compliant and what can be improved.',
    'Before that, I led the commercial team at <strong>Cápsula Júnior</strong> and <strong>RN Júnior</strong>: I built the sales process from scratch, tripling closed projects, and secured more than <strong>15 partnerships</strong> with about <strong>20% growth</strong> in annual revenue. Alongside this, I have always built software, from a <strong>digital health</strong> case study to AI automation tools.',
  ],
  ferramentas: [
    { grupo: 'Data and BI', itens: ['Python', 'SQL', 'Pandas', 'NumPy', 'Power BI', 'Excel', 'Matplotlib'] },
    { grupo: 'Development and AI', itens: ['Java', 'Spring Boot', 'React', 'FastAPI', 'REST APIs', 'PostgreSQL', 'Git', 'Transformers'] },
    { grupo: 'Pharmacy and business', itens: ['Regulatory Affairs', 'Quality control', 'Market intelligence', 'CRM', 'Technical negotiation'] },
  ],
  experiencia: [
    {
      cargo: 'Trainee', empresa: 'Plantus', sobreEmpresa: 'Manufacturer of oils, extracts and sanitizing products.', periodo: 'Jul 2026 – present',
      descricao: 'I work in Regulatory Affairs and Quality Assurance and apply Python and AI to regulatory information.',
      tags: ['Regulatory Affairs', 'Quality Assurance', 'Python', 'AI'],
    },
    {
      cargo: 'Intern', empresa: 'Plantus', sobreEmpresa: 'Manufacturer of oils, extracts and sanitizing products.', periodo: 'Feb – Jul 2026',
      descricao: 'Provided consultative service to pharmacies, manufacturers and distributors, rolled out the CRM and supported the Regulatory Affairs team.',
      tags: ['Consultative sales', 'CRM', 'Regulatory Affairs'],
    },
    {
      cargo: 'Biochemistry and Quality Control', empresa: 'DNA Center', periodo: 'Feb – Jul 2025',
      descricao: 'Quality control routines under RDC 302, Brazil’s clinical laboratory regulation, making the workflow up to 15% faster.',
      tags: ['Quality control', 'RDC 302', 'Biochemistry'],
    },
    {
      cargo: 'Business Coordinator', empresa: 'RN Júnior', periodo: '2024',
      descricao: 'Closed more than 15 partnerships, with about 20% growth in annual revenue.',
      tags: ['Business development', 'Partnerships'],
    },
    {
      cargo: 'Vice President of Business', empresa: 'Cápsula Júnior', periodo: 'Oct 2022 – 2023',
      descricao: 'Built the sales process from scratch, tripling closed projects with satisfaction above 90%.',
      tags: ['Sales process', 'Business development'],
    },
  ],
  formacao: [
    { curso: 'Bachelor’s Degree in Pharmacy', sigla: 'UFRN', instituicao: 'Federal University of Rio Grande do Norte', periodo: '2022 – 2026' },
  ],
  premios: [],
  idiomas: [],
};

const pt: Perfil = {
  nomeCompleto: 'Pedro Paulo de Melo Ferreira',
  local: 'Recife, PE',
  sobre: [
    'Sou farmacêutico formado pela <strong>UFRN</strong> e trabalho com <strong>dados, BI e IA aplicada</strong>. Uso análise de dados e inteligência de mercado para ajudar a indústria farmacêutica e a saúde a decidir melhor.',
    'Hoje atuo em <strong>Assuntos Regulatórios e Garantia da Qualidade</strong> na Plantus, indústria de óleos, extratos e saneantes. Uso Python e IA para organizar informação sanitária e mostrar o que está pendente, o que está conforme e o que dá para melhorar.',
    'Antes, liderei a área comercial da <strong>Cápsula Júnior</strong> e da <strong>RN Júnior</strong>: criei o processo comercial do zero, com projetos fechados triplicados, e passei de <strong>15 parcerias</strong> com cerca de <strong>20% de crescimento</strong> no faturamento anual. Em paralelo, sempre construí software, de um estudo de caso em <strong>saúde digital</strong> a ferramentas de automação com IA.',
  ],
  ferramentas: [
    { grupo: 'Dados e BI', itens: ['Python', 'SQL', 'Pandas', 'NumPy', 'Power BI', 'Excel', 'Matplotlib'] },
    { grupo: 'Desenvolvimento e IA', itens: ['Java', 'Spring Boot', 'React', 'FastAPI', 'APIs REST', 'PostgreSQL', 'Git', 'Transformers'] },
    { grupo: 'Farmácia e negócio', itens: ['Assuntos Regulatórios', 'Controle de qualidade', 'Inteligência de mercado', 'CRM', 'Negociação técnica'] },
  ],
  experiencia: [
    {
      cargo: 'Trainee', empresa: 'Plantus', sobreEmpresa: 'Indústria de óleos, extratos e saneantes.', periodo: 'Jul 2026 – hoje',
      descricao: 'Atuo em Assuntos Regulatórios e Garantia da Qualidade e aplico Python e IA à informação regulatória.',
      tags: ['Assuntos Regulatórios', 'Garantia da Qualidade', 'Python', 'IA'],
    },
    {
      cargo: 'Estagiário', empresa: 'Plantus', sobreEmpresa: 'Indústria de óleos, extratos e saneantes.', periodo: 'Fev – Jul 2026',
      descricao: 'Atendi farmácias, indústrias e distribuidores de forma consultiva, implantei o CRM e apoiei a área de Regulatórios.',
      tags: ['Venda consultiva', 'CRM', 'Assuntos Regulatórios'],
    },
    {
      cargo: 'Bioquímica e Controle de Qualidade', empresa: 'DNA Center', periodo: 'Fev – Jul 2025',
      descricao: 'Rotinas de controle de qualidade sob a RDC 302, com ganho de até 15% de agilidade no fluxo.',
      tags: ['Controle de qualidade', 'RDC 302', 'Bioquímica'],
    },
    {
      cargo: 'Coordenador de Negócios', empresa: 'RN Júnior', periodo: '2024',
      descricao: 'Mais de 15 parcerias fechadas e cerca de 20% de crescimento no faturamento anual.',
      tags: ['Desenvolvimento de negócios', 'Parcerias'],
    },
    {
      cargo: 'Vice-Presidente de Negócios', empresa: 'Cápsula Júnior', periodo: 'Out 2022 – 2023',
      descricao: 'Processo comercial criado do zero, com projetos fechados triplicados e satisfação acima de 90%.',
      tags: ['Processo comercial', 'Desenvolvimento de negócios'],
    },
  ],
  formacao: [
    { curso: 'Bacharelado em Farmácia', sigla: 'UFRN', instituicao: 'Universidade Federal do Rio Grande do Norte', periodo: '2022 – 2026' },
  ],
  premios: [],
  idiomas: [],
};

export const perfil: Traduzido<Perfil> = { en, pt };
