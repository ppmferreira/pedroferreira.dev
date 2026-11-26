import type { Traduzido } from '@/lib/i18n';
import type { Perfil } from '@/lib/tipos';

/**
 * Conteúdo da página inicial e do currículo, em inglês (en) e português (pt). Altere sempre os dois.
 *
 * Campos opcionais que aparecem assim que você preencher:
 *   resumoCurriculo: resumo curto do currículo; sem ele, o currículo repete o texto de `sobre`
 *   ferramentas: o tempo de cada skill vem do ano de início, em DESDE (logo abaixo)
 *   experiencia: link, regime, sobreEmpresa, local, itens, tags, verProjetos
 *   premios:     { vezes: 2, titulo: '...', instituicao: '...', descricao: '...', itens: ['...'] }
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
    'Software Engineer with experience building desktop applications, server monitoring systems, automated distribution tools, software for online gaming environments and AI-powered applications, freelancing on and off since 2016. Most recently at Plantus, as an intern and then a Regulatory Affairs and Quality Assurance Trainee, building internal solutions with applied AI, such as a CRM and process control, and using Python to organize regulatory information in the pharmaceutical industry. Earlier experience in bioinformatics and as Business Coordinator at RN Júnior, with 15+ partnerships and approximately 20% annual revenue growth. Holds a degree in Pharmaceutical Sciences from UFRN.',
  sobre: [
    'I\'m a Software Engineer with a degree in <strong>Pharmaceutical Sciences from UFRN</strong> and a background in business development. I build software products at the intersection of <strong>technology, science and business</strong>, combining software engineering, applied AI and data analytics.',
    'I started programming at 16 on a Minecraft server called <strong>YouCraft</strong>, and since 2016 I have freelanced on and off. My journey in technology includes developing software for online gaming environments, building desktop applications, server monitoring systems, automated distribution tools and data management solutions. More recently, I\'ve expanded my work into <strong>AI-powered applications, process automation and scientific computing</strong>.',
    'Most recently, at <strong>Plantus</strong>, I used <strong>applied AI</strong> to build internal solutions, such as a CRM and the company’s own process control, and applied Python to information management and process improvement within the pharmaceutical industry, connecting scientific knowledge with technology.',
    'Previously, I coordinated business and relationships at <strong>RN Júnior</strong>, where I established <strong>15+ partnerships</strong> and contributed to approximately <strong>20% annual revenue growth</strong>.',
  ],
  ferramentas: [
    { grupo: 'Languages', itens: [h('Java', DESDE.java), h('SQL', DESDE.sql), h('Python', DESDE.python)] },
    { grupo: 'Frameworks', itens: [h('React', DESDE.react), h('FastAPI', DESDE.fastApi), h('Spring Boot', DESDE.springBoot)] },
    { grupo: 'Data & BI', itens: [h('Excel', DESDE.excel), h('PostgreSQL', DESDE.postgresql), 'MongoDB', h('Pandas', DESDE.pythonLibs), h('NumPy', DESDE.pythonLibs), h('Matplotlib', DESDE.pythonLibs), h('Power BI', DESDE.powerBi)] },
    { grupo: 'Platform & AI', itens: [h('Linux', DESDE.linux), h('AI Development', DESDE.ia), h('REST APIs', DESDE.apisRest), h('Transformers', DESDE.pythonLibs), h('Git', DESDE.git), h('Docker', DESDE.docker)] },
  ],
  experiencia: [
    {
      cargo: 'Software Developer', empresa: 'Freelance', periodo: '2016 – present',
      descricao: 'I started programming at 16 on a Minecraft server called YouCraft and have taken on development work ever since, on and off, balancing it with school, preparation for civil service exams and university. Some of that work is in the Projects tab.',
      tags: ['Software development', 'Freelance'],
      verProjetos: true,
    },
    {
      cargo: 'Regulatory Affairs and Quality Assurance Trainee', empresa: 'Plantus', sobreEmpresa: 'Manufacturer of oils, extracts and sanitizing products.', periodo: 'Jul – Nov 2026', local: 'Natal, Brazil',
      descricao: 'Combined my pharmaceutical background with technology to improve how regulatory information is organized, analyzed and monitored.',
      itens: [
        'Applied Python, AI and data analysis to organize and evaluate regulatory information.',
        'Identified compliance requirements, documentation gaps and pending regulatory matters.',
        'Turned scattered information into accessible, actionable data.',
        'Supported process improvement and evidence-based decisions in Regulatory Affairs and Quality Assurance.',
      ],
      tags: ['Regulatory Affairs', 'Quality Assurance', 'Python', 'AI'],
    },
    {
      cargo: 'Sales and Regulatory Affairs Intern', empresa: 'Plantus', sobreEmpresa: 'Manufacturer of oils, extracts and sanitizing products.', periodo: 'Feb – Jul 2026', local: 'Natal, Brazil',
      descricao: 'Used technology, mainly applied AI, to build internal solutions for the company, alongside consultative service to pharmacies, manufacturers and distributors and regulatory compliance routines.',
      itens: [
        'Built internal solutions with applied AI, designed around the company’s own routines.',
        'Developed an in-house CRM to log and track requests, documentation status and pending tasks.',
        'Created the company’s own process control system.',
        'Reviewed raw material documentation and inspection reports against ANVISA and SUVISA-RN requirements.',
        'Helped structure the company’s portfolio and its regulatory demands.',
        'Organized and monitored regulatory documentation.',
      ],
      tags: ['Applied AI', 'Internal tools', 'CRM', 'Process control', 'Regulatory Affairs', 'Consultative sales'],
    },
    {
      cargo: 'Business and Relationship Coordinator', empresa: 'RN Júnior', periodo: 'Jan 2024 – Jan 2025', local: 'Natal, Brazil',
      descricao: 'Led strategic projects in Brazil’s Junior Enterprise Movement, closing more than 15 partnerships with about 20% growth in annual revenue.',
      itens: [
        'Structured commercial and corporate relationship processes, expanding the network and long-term partnerships.',
        'Used data analysis to identify growth opportunities and support strategic decisions.',
        'Organized training for team members, raising maturity and project delivery standards.',
        'Connected companies, institutional partners and entrepreneurship organizations.',
      ],
      tags: ['Business development', 'Partnerships', 'Data analysis'],
    },
    {
      cargo: 'Research and Development Intern', empresa: 'DNA GTx Bioinformatics', periodo: 'Jun – Sep 2024', local: 'Natal, Brazil',
      descricao: 'Part of the innovation team, supporting bacterial and fungal bioanalysis projects for personalized medicine, with a focus on speeding up the processing and interpretation of genomic data.',
      itens: [
        'Developed Python routines to manipulate and cross-reference large volumes of biological data.',
        'Built data visualizations to support the reading and interpretation of results.',
        'Used MongoDB to store and manage genomic information, improving data retrieval and result traceability.',
        'Collaborated with researchers to turn biological data into insights applicable to molecular diagnostics.',
        'Delivered solutions that made diagnostic analysis easier and supported more accurate genetic assessments.',
        'Connected my pharmaceutical education to bioinformatics, applying programming and data management to biological and diagnostic challenges.',
      ],
      tags: ['Bioinformatics', 'Genomics', 'Python', 'MongoDB', 'Molecular diagnostics', 'Personalized medicine'],
    },
  ],
  formacao: [
    { curso: 'Bachelor’s Degree in Pharmacy', sigla: 'UFRN', instituicao: 'Federal University of Rio Grande do Norte', periodo: 'Aug 2022 – Jul 2026' },
    { curso: 'Specialization in Bioinformatics', sigla: 'UCSD', instituicao: 'University of California San Diego', periodo: 'Nov 2026 – in progress', tags: ['Bioinformatics', 'Computational Biology', 'Biomathematics'] },
  ],
  certificacoes: [
    'Python Programming Fundamentals',
    'Data Analysis and Visualization with Python',
    'Working in Agile Teams',
    'Certificate of Participation, VI Vitrine da Inovação (2026)',
    '5 Steps to Becoming a Successful Pharmaceutical Sales Representative',
  ],
  premios: [],
  idiomas: [
    { idioma: 'Portuguese', nivel: 'Native' },
    { idioma: 'English', nivel: 'Full professional proficiency' },
    { idioma: 'Spanish', nivel: 'Limited working proficiency' },
  ],
};

const pt: Perfil = {
  nomeCompleto: 'Pedro Paulo de Melo Ferreira',
  local: 'Recife, Brasil',
  resumoCurriculo:
    'Engenheiro de Software com experiência no desenvolvimento de aplicações desktop, sistemas de monitoramento de servidores, ferramentas de distribuição automatizada, soluções para jogos online e aplicações de inteligência artificial, atuando como freelancer entre pausas e retomadas desde 2016. Mais recentemente atuou na Plantus, como estagiário e depois Trainee de Assuntos Regulatórios e Garantia da Qualidade, desenvolvendo soluções internas com IA aplicada, como CRM e controle de processos, e usando Python para organizar a informação regulatória na indústria farmacêutica. Tem experiência anterior em bioinformática e como Coordenador de Negócios na RN Júnior, com mais de 15 parcerias e cerca de 20% de crescimento no faturamento anual. Formado em Ciências Farmacêuticas pela UFRN.',
  sobre: [
    'Sou Engenheiro de Software, formado em <strong>Ciências Farmacêuticas pela UFRN</strong>, com experiência em desenvolvimento de negócios. Construo produtos digitais na interseção entre <strong>tecnologia, ciência e negócios</strong>, combinando engenharia de software, inteligência artificial aplicada e análise de dados.',
    'Comecei a programar aos 16 anos em um servidor de Minecraft chamado <strong>YouCraft</strong> e, desde 2016, trabalho como freelancer entre pausas e retomadas. Minha trajetória na tecnologia inclui o desenvolvimento de soluções para jogos online, aplicações desktop, sistemas de monitoramento de servidores, ferramentas de distribuição automatizada e gerenciamento de dados. Mais recentemente, expandi minha atuação para <strong>aplicações de inteligência artificial, automação de processos e computação científica</strong>.',
    'Mais recentemente, na <strong>Plantus</strong>, usei <strong>IA aplicada</strong> para desenvolver soluções internas, como um CRM e o controle de processos nativo da empresa, e apliquei Python à gestão de informações e à melhoria de processos na indústria farmacêutica, conectando conhecimento científico e tecnologia.',
    'Anteriormente, coordenei a área de negócios e relacionamento da <strong>RN Júnior</strong>, onde estabeleci <strong>mais de 15 parcerias</strong> e contribuí para um crescimento anual de aproximadamente <strong>20% no faturamento</strong>.',
  ],
  ferramentas: [
    { grupo: 'Linguagens', itens: [h('Java', DESDE.java), h('SQL', DESDE.sql), h('Python', DESDE.python)] },
    { grupo: 'Frameworks', itens: [h('React', DESDE.react), h('FastAPI', DESDE.fastApi), h('Spring Boot', DESDE.springBoot)] },
    { grupo: 'Dados & BI', itens: [h('Excel', DESDE.excel), h('PostgreSQL', DESDE.postgresql), 'MongoDB', h('Pandas', DESDE.pythonLibs), h('NumPy', DESDE.pythonLibs), h('Matplotlib', DESDE.pythonLibs), h('Power BI', DESDE.powerBi)] },
    { grupo: 'Plataforma & IA', itens: [h('Linux', DESDE.linux), h('Desenvolvimento com IA', DESDE.ia), h('APIs REST', DESDE.apisRest), h('Transformers', DESDE.pythonLibs), h('Git', DESDE.git), h('Docker', DESDE.docker)] },
  ],
  experiencia: [
    {
      cargo: 'Desenvolvedor de Software', empresa: 'Freelancer', periodo: '2016 – hoje',
      descricao: 'Comecei a programar aos 16 anos em um servidor de Minecraft chamado YouCraft e desde então pego trabalhos de desenvolvimento, entre pausas e retomadas, conciliando com a escola, os estudos para concursos e a graduação. Alguns desses trabalhos estão na aba Projetos.',
      tags: ['Desenvolvimento de software', 'Freelancer'],
      verProjetos: true,
    },
    {
      cargo: 'Trainee de Assuntos Regulatórios e Garantia da Qualidade', empresa: 'Plantus', sobreEmpresa: 'Indústria de óleos, extratos e saneantes.', periodo: 'Jul – Nov 2026', local: 'Natal, RN',
      descricao: 'Uni a formação farmacêutica à tecnologia para melhorar a forma como a informação regulatória é organizada, analisada e acompanhada.',
      itens: [
        'Apliquei Python, IA e análise de dados para organizar e avaliar informações regulatórias.',
        'Identifiquei requisitos de conformidade, lacunas de documentação e pendências regulatórias.',
        'Transformei informações dispersas em dados acessíveis e acionáveis.',
        'Apoiei melhorias de processo e decisões baseadas em evidências em Regulatórios e Garantia da Qualidade.',
      ],
      tags: ['Assuntos Regulatórios', 'Garantia da Qualidade', 'Python', 'IA'],
    },
    {
      cargo: 'Estagiário de Vendas e Assuntos Regulatórios', empresa: 'Plantus', sobreEmpresa: 'Indústria de óleos, extratos e saneantes.', periodo: 'Fev – Jul 2026', local: 'Natal, RN',
      descricao: 'Usei tecnologia, principalmente IA aplicada, para desenvolver soluções internas na empresa, junto do atendimento consultivo a farmácias, indústrias e distribuidores e das rotinas de conformidade regulatória.',
      itens: [
        'Desenvolvi soluções internas com IA aplicada, pensadas para a rotina da própria empresa.',
        'Criei um CRM interno para registrar e acompanhar solicitações, situação de documentos e pendências.',
        'Desenvolvi o sistema de controle de processos nativo da empresa.',
        'Revisei documentação de matérias-primas e relatórios de inspeção conforme exigências da ANVISA e da SUVISA-RN.',
        'Ajudei a estruturar o portfólio da empresa e as demandas regulatórias ligadas a ele.',
        'Organizei e monitorei a documentação regulatória.',
      ],
      tags: ['IA aplicada', 'Soluções internas', 'CRM', 'Controle de processos', 'Assuntos Regulatórios', 'Venda consultiva'],
    },
    {
      cargo: 'Coordenador de Negócios e Relacionamento', empresa: 'RN Júnior', periodo: 'Jan 2024 – Jan 2025', local: 'Natal, RN',
      descricao: 'Liderei projetos estratégicos no Movimento Empresa Júnior, com mais de 15 parcerias fechadas e cerca de 20% de crescimento no faturamento anual.',
      itens: [
        'Estruturei processos comerciais e de relacionamento corporativo, ampliando a rede e as parcerias de longo prazo.',
        'Usei análise de dados para identificar oportunidades de crescimento e apoiar decisões estratégicas.',
        'Organizei capacitações para os membros, elevando a maturidade e o padrão de entrega dos projetos.',
        'Conectei empresas, parceiros institucionais e organizações de empreendedorismo.',
      ],
      tags: ['Desenvolvimento de negócios', 'Parcerias', 'Análise de dados'],
    },
    {
      cargo: 'Estagiário de Pesquisa e Desenvolvimento', empresa: 'DNA GTx Bioinformatics', periodo: 'Jun – Set 2024', local: 'Natal, RN',
      descricao: 'Integrei o time de inovação, apoiando projetos de bioanálise de bactérias e fungos voltados à medicina personalizada, com foco em acelerar o processamento e a interpretação de dados genômicos.',
      itens: [
        'Desenvolvi rotinas em Python para manipular e cruzar grandes volumes de dados biológicos.',
        'Criei visualizações de dados para apoiar a leitura e a interpretação dos resultados.',
        'Usei MongoDB para armazenar e gerenciar informações genômicas, melhorando a recuperação dos dados e a rastreabilidade dos resultados.',
        'Colaborei com pesquisadores para transformar dados biológicos em informação aplicável ao diagnóstico molecular.',
        'Entreguei soluções que facilitaram a análise diagnóstica e deram mais precisão às avaliações genéticas.',
        'Conectei a formação farmacêutica à bioinformática, aplicando programação e gestão de dados a desafios biológicos e diagnósticos.',
      ],
      tags: ['Bioinformática', 'Genômica', 'Python', 'MongoDB', 'Diagnóstico molecular', 'Medicina personalizada'],
    },
  ],
  formacao: [
    { curso: 'Bacharelado em Farmácia', sigla: 'UFRN', instituicao: 'Universidade Federal do Rio Grande do Norte', periodo: 'Ago 2022 – Jul 2026' },
    { curso: 'Especialização em Bioinformática', sigla: 'UCSD', instituicao: 'University of California San Diego', periodo: 'Nov 2026 – em andamento', tags: ['Bioinformática', 'Biologia Computacional', 'Biomatemática'] },
  ],
  certificacoes: [
    'Python Programming Fundamentals',
    'Data Analysis and Visualization with Python',
    'Trabalhando em Equipes Ágeis',
    'Certificado de Participação, VI Vitrine da Inovação (2026)',
    '5 Passos para se tornar um propagandista de sucesso',
  ],
  premios: [],
  idiomas: [
    { idioma: 'Português', nivel: 'Nativo' },
    { idioma: 'Inglês', nivel: 'Proficiência profissional completa' },
    { idioma: 'Espanhol', nivel: 'Proficiência profissional limitada' },
  ],
};

export const perfil: Traduzido<Perfil> = { en, pt };
