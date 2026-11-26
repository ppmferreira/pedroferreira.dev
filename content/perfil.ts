import type { Traduzido } from '@/lib/i18n';
import type { Perfil } from '@/lib/tipos';

/**
 * Conteúdo da página inicial e do currículo, em inglês (en) e português (pt). Altere sempre os dois.
 *
 * Campos opcionais que aparecem assim que você preencher:
 *   resumoCurriculo: resumo curto do currículo; sem ele, o currículo repete o texto de `sobre`
 *   ferramentas: o tempo de cada skill vem do ano de início, em DESDE (logo abaixo)
 *   experiencia: link, regime, sobreEmpresa, local, itens
 *   premios:     { vezes: 2, titulo: '...', instituicao: '...', descricao: '...', itens: ['...'] }
 *   idiomas:     { idioma: 'English', nivel: 'Advanced' }
 */
/**
 * Ano em que comecei com cada skill. O site mostra há quantos anos, pela data de quem está visitando,
 * então não precisa publicar de novo a cada virada de ano. Sem ano, a skill aparece só com o nome.
 */
const DESDE: Record<string, number | undefined> = {
  java: 2014, sql: 2015, python: 2022,
  springBoot: 2025, react: 2024, fastApi: 2024,
  excel: 2016, postgresql: 2022, pythonLibs: 2023, powerBi: 2026,
  linux: 2016, ia: 2022, apisRest: 2022, git: 2024, docker: 2025,
};

const h = (nome: string, desde?: number) => (desde ? { nome, desde } : nome);

const en: Perfil = {
  nomeCompleto: 'Pedro Paulo de Melo Ferreira',
  local: 'Recife, Brazil',
  resumoCurriculo:
    'Software Engineer with experience building desktop applications, server monitoring systems, automated distribution tools, software for online gaming environments and AI-powered applications. Currently a Trainee at Plantus, applying Python and AI to regulatory information and process improvement in the pharmaceutical industry. Former Vice President of Business at Cápsula Júnior, building the sales process from scratch and tripling closed projects, and Business Coordinator at RN Júnior, with 15+ partnerships and approximately 20% annual revenue growth. Holds a degree in Pharmaceutical Sciences from UFRN.',
  sobre: [
    'I\'m a Software Engineer with a degree in <strong>Pharmaceutical Sciences from UFRN</strong> and a background in business development. I build software products at the intersection of <strong>technology, science and business</strong>, combining software engineering, applied AI and data analytics.',
    'My journey in technology includes developing software for online gaming environments, building desktop applications, server monitoring systems, automated distribution tools and data management solutions. More recently, I\'ve expanded my work into <strong>AI-powered applications, process automation and scientific computing</strong>.',
    'At <strong>Plantus</strong>, I apply Python and artificial intelligence to information management and process improvement within the pharmaceutical industry, connecting scientific knowledge with technology.',
    'Previously, I held business leadership roles at <strong>Cápsula Júnior and RN Júnior</strong>, where I built commercial processes from scratch, tripled the number of projects closed, established <strong>15+ partnerships</strong> and contributed to approximately <strong>20% annual revenue growth</strong>.',
  ],
  ferramentas: [
    { grupo: 'Languages', itens: [h('Java', DESDE.java), h('SQL', DESDE.sql), h('Python', DESDE.python)] },
    { grupo: 'Frameworks', itens: [h('React', DESDE.react), h('FastAPI', DESDE.fastApi), h('Spring Boot', DESDE.springBoot)] },
    { grupo: 'Data & BI', itens: [h('Excel', DESDE.excel), h('PostgreSQL', DESDE.postgresql), h('Pandas', DESDE.pythonLibs), h('NumPy', DESDE.pythonLibs), h('Matplotlib', DESDE.pythonLibs), h('Power BI', DESDE.powerBi)] },
    { grupo: 'Platform & AI', itens: [h('Linux', DESDE.linux), h('AI Development', DESDE.ia), h('REST APIs', DESDE.apisRest), h('Transformers', DESDE.pythonLibs), h('Git', DESDE.git), h('Docker', DESDE.docker)] },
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
  local: 'Recife, Brasil',
  resumoCurriculo:
    'Engenheiro de Software com experiência no desenvolvimento de aplicações desktop, sistemas de monitoramento de servidores, ferramentas de distribuição automatizada, soluções para jogos online e aplicações de inteligência artificial. Atualmente é Trainee na Plantus, aplicando Python e IA à informação regulatória e à melhoria de processos na indústria farmacêutica. Foi Vice-Presidente de Negócios na Cápsula Júnior, onde estruturou o processo comercial do zero e triplicou os projetos fechados, e Coordenador de Negócios na RN Júnior, com mais de 15 parcerias e cerca de 20% de crescimento no faturamento anual. Formado em Ciências Farmacêuticas pela UFRN.',
  sobre: [
    'Sou Engenheiro de Software, formado em <strong>Ciências Farmacêuticas pela UFRN</strong>, com experiência em desenvolvimento de negócios. Construo produtos digitais na interseção entre <strong>tecnologia, ciência e negócios</strong>, combinando engenharia de software, inteligência artificial aplicada e análise de dados.',
    'Minha trajetória na tecnologia inclui o desenvolvimento de soluções para jogos online, aplicações desktop, sistemas de monitoramento de servidores, ferramentas de distribuição automatizada e gerenciamento de dados. Mais recentemente, expandi minha atuação para <strong>aplicações de inteligência artificial, automação de processos e computação científica</strong>.',
    'Na <strong>Plantus</strong>, aplico Python e inteligência artificial à gestão de informações e à melhoria de processos na indústria farmacêutica, conectando conhecimento científico e tecnologia.',
    'Anteriormente, ocupei posições de liderança de negócios na <strong>Cápsula Júnior e RN Júnior</strong>, onde estruturei processos comerciais do zero, tripliquei o número de projetos fechados, estabeleci <strong>mais de 15 parcerias</strong> e contribuí para um crescimento anual de aproximadamente <strong>20% no faturamento</strong>.',
  ],
  ferramentas: [
    { grupo: 'Linguagens', itens: [h('Java', DESDE.java), h('SQL', DESDE.sql), h('Python', DESDE.python)] },
    { grupo: 'Frameworks', itens: [h('React', DESDE.react), h('FastAPI', DESDE.fastApi), h('Spring Boot', DESDE.springBoot)] },
    { grupo: 'Dados & BI', itens: [h('Excel', DESDE.excel), h('PostgreSQL', DESDE.postgresql), h('Pandas', DESDE.pythonLibs), h('NumPy', DESDE.pythonLibs), h('Matplotlib', DESDE.pythonLibs), h('Power BI', DESDE.powerBi)] },
    { grupo: 'Plataforma & IA', itens: [h('Linux', DESDE.linux), h('Desenvolvimento com IA', DESDE.ia), h('APIs REST', DESDE.apisRest), h('Transformers', DESDE.pythonLibs), h('Git', DESDE.git), h('Docker', DESDE.docker)] },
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
