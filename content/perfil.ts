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
    'Software Engineer with experience building desktop applications, server monitoring systems, automated distribution tools, software for online gaming environments and AI-powered applications, freelancing on and off since 2016. Most recently a Regulatory Affairs and Quality Assurance Trainee at Plantus, applying Python and AI to regulatory information and process improvement in the pharmaceutical industry, with earlier experience in bioinformatics and clinical laboratory quality control. Former Chair of the Board and Vice President of Business at Cápsula Júnior, building the sales process from scratch and tripling closed projects, and Business Coordinator at RN Júnior, with 15+ partnerships and approximately 20% annual revenue growth. Holds a degree in Pharmaceutical Sciences from UFRN.',
  sobre: [
    'I\'m a Software Engineer with a degree in <strong>Pharmaceutical Sciences from UFRN</strong> and a background in business development. I build software products at the intersection of <strong>technology, science and business</strong>, combining software engineering, applied AI and data analytics.',
    'I started programming at 16 on a Minecraft server called <strong>YouCraft</strong>, and since 2016 I have freelanced on and off. My journey in technology includes developing software for online gaming environments, building desktop applications, server monitoring systems, automated distribution tools and data management solutions. More recently, I\'ve expanded my work into <strong>AI-powered applications, process automation and scientific computing</strong>.',
    'Most recently, at <strong>Plantus</strong>, I applied Python and artificial intelligence to information management and process improvement within the pharmaceutical industry, connecting scientific knowledge with technology.',
    'Previously, I held business leadership roles at <strong>Cápsula Júnior and RN Júnior</strong>, where I built commercial processes from scratch, tripled the number of projects closed, established <strong>15+ partnerships</strong> and contributed to approximately <strong>20% annual revenue growth</strong>.',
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
      descricao: 'Consultative service to pharmacies, manufacturers and distributors, plus the documentation and follow-up routines behind regulatory compliance.',
      itens: [
        'Reviewed raw material documentation and inspection reports against ANVISA and SUVISA-RN requirements.',
        'Rolled out the CRM and used it to track requests, documentation status and pending tasks.',
        'Helped structure the company’s portfolio and its regulatory demands.',
        'Organized and monitored regulatory documentation.',
      ],
      tags: ['Consultative sales', 'CRM', 'Regulatory Affairs'],
    },
    {
      cargo: 'Biochemistry and Quality Control Intern', empresa: 'DNA Center', sobreEmpresa: 'Clinical analysis laboratory.', periodo: 'Feb – Jul 2025', local: 'Natal, Brazil',
      descricao: 'Biochemical analysis and quality control routines under RDC 302, Brazil’s clinical laboratory regulation.',
      itens: [
        'Performed biochemical analyses and supported routine laboratory activities.',
        'Took part in quality control procedures that keep processes consistent and reliable.',
        'Contributed to workflow improvements that made processes up to 15% faster and reduced rework.',
      ],
      tags: ['Quality control', 'RDC 302', 'Biochemistry'],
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
      cargo: 'Chair of the Board', empresa: 'Cápsula Júnior', periodo: 'Jan – Dec 2024', local: 'Natal, Brazil',
      descricao: 'Governance, strategic direction and knowledge continuity in an organization with constant student turnover.',
      itens: [
        'Advised the executive board on governance, operational efficiency and innovation.',
        'Structured trainee onboarding and standardized internal workflows.',
        'Prepared future leaders through succession planning and knowledge transfer.',
      ],
      tags: ['Governance', 'Leadership'],
    },
    {
      cargo: 'Research and Development Intern', empresa: 'DNA GTx Bioinformatics', periodo: 'Jun – Sep 2024', local: 'Natal, Brazil',
      descricao: 'Supported bacterial and fungal bioanalysis projects for personalized medicine.',
      itens: [
        'Developed Python routines to handle, cross-reference and visualize large volumes of biological data.',
        'Used MongoDB to store genomic information, improving retrieval and traceability.',
        'Worked with researchers to turn biological data into insights for molecular diagnostics.',
      ],
      tags: ['Bioinformatics', 'Python', 'MongoDB'],
    },
    {
      cargo: 'Vice President of Business', empresa: 'Cápsula Júnior', periodo: 'Jan – Dec 2023', local: 'Natal, Brazil',
      descricao: 'Owned commercial and growth strategy: built the sales process from scratch, tripling closed projects with satisfaction above 90%.',
      itens: [
        'Structured the process from prospecting to post-sales, with sales playbooks and pipelines.',
        'Trained and led the team around conversion rate, average ticket and customer acquisition cost.',
        'Negotiated contracts and represented the organization at business events.',
        'Introduced account management to improve retention, upselling and cross-selling.',
      ],
      tags: ['Sales process', 'Business development', 'Leadership'],
    },
    {
      cargo: 'Trainee', empresa: 'Cápsula Júnior', periodo: 'Nov – Dec 2022', local: 'Natal, Brazil',
      descricao: 'First structured contact with business operations and multidisciplinary teamwork, the starting point for the leadership roles that followed.',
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
    'Engenheiro de Software com experiência no desenvolvimento de aplicações desktop, sistemas de monitoramento de servidores, ferramentas de distribuição automatizada, soluções para jogos online e aplicações de inteligência artificial, atuando como freelancer entre pausas e retomadas desde 2016. Mais recentemente foi Trainee de Assuntos Regulatórios e Garantia da Qualidade na Plantus, aplicando Python e IA à informação regulatória e à melhoria de processos na indústria farmacêutica, com experiência anterior em bioinformática e em controle de qualidade de laboratório clínico. Foi Presidente do Conselho e Vice-Presidente de Negócios na Cápsula Júnior, onde estruturou o processo comercial do zero e triplicou os projetos fechados, e Coordenador de Negócios na RN Júnior, com mais de 15 parcerias e cerca de 20% de crescimento no faturamento anual. Formado em Ciências Farmacêuticas pela UFRN.',
  sobre: [
    'Sou Engenheiro de Software, formado em <strong>Ciências Farmacêuticas pela UFRN</strong>, com experiência em desenvolvimento de negócios. Construo produtos digitais na interseção entre <strong>tecnologia, ciência e negócios</strong>, combinando engenharia de software, inteligência artificial aplicada e análise de dados.',
    'Comecei a programar aos 16 anos em um servidor de Minecraft chamado <strong>YouCraft</strong> e, desde 2016, trabalho como freelancer entre pausas e retomadas. Minha trajetória na tecnologia inclui o desenvolvimento de soluções para jogos online, aplicações desktop, sistemas de monitoramento de servidores, ferramentas de distribuição automatizada e gerenciamento de dados. Mais recentemente, expandi minha atuação para <strong>aplicações de inteligência artificial, automação de processos e computação científica</strong>.',
    'Mais recentemente, na <strong>Plantus</strong>, apliquei Python e inteligência artificial à gestão de informações e à melhoria de processos na indústria farmacêutica, conectando conhecimento científico e tecnologia.',
    'Anteriormente, ocupei posições de liderança de negócios na <strong>Cápsula Júnior e RN Júnior</strong>, onde estruturei processos comerciais do zero, tripliquei o número de projetos fechados, estabeleci <strong>mais de 15 parcerias</strong> e contribuí para um crescimento anual de aproximadamente <strong>20% no faturamento</strong>.',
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
      descricao: 'Atendimento consultivo a farmácias, indústrias e distribuidores, além das rotinas de documentação e acompanhamento que sustentam a conformidade regulatória.',
      itens: [
        'Revisei documentação de matérias-primas e relatórios de inspeção conforme exigências da ANVISA e da SUVISA-RN.',
        'Implantei o CRM e o usei para acompanhar solicitações, situação de documentos e pendências.',
        'Ajudei a estruturar o portfólio da empresa e as demandas regulatórias ligadas a ele.',
        'Organizei e monitorei a documentação regulatória.',
      ],
      tags: ['Venda consultiva', 'CRM', 'Assuntos Regulatórios'],
    },
    {
      cargo: 'Estagiário de Bioquímica e Controle de Qualidade', empresa: 'DNA Center', sobreEmpresa: 'Laboratório de análises clínicas.', periodo: 'Fev – Jul 2025', local: 'Natal, RN',
      descricao: 'Análises bioquímicas e rotinas de controle de qualidade sob a RDC 302.',
      itens: [
        'Realizei análises bioquímicas e apoiei as atividades de rotina do laboratório.',
        'Participei de procedimentos de controle de qualidade que mantêm os processos consistentes e confiáveis.',
        'Contribuí com melhorias de fluxo que deram até 15% de agilidade aos processos e reduziram o retrabalho.',
      ],
      tags: ['Controle de qualidade', 'RDC 302', 'Bioquímica'],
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
      cargo: 'Presidente do Conselho', empresa: 'Cápsula Júnior', periodo: 'Jan – Dez 2024', local: 'Natal, RN',
      descricao: 'Governança, direção estratégica e preservação do conhecimento em uma organização com rotatividade constante de estudantes.',
      itens: [
        'Assessorei a diretoria executiva em decisões de governança, eficiência operacional e inovação.',
        'Estruturei a integração de novos trainees e padronizei fluxos internos.',
        'Preparei novas lideranças com planejamento sucessório e transferência de conhecimento.',
      ],
      tags: ['Governança', 'Liderança'],
    },
    {
      cargo: 'Estagiário de Pesquisa e Desenvolvimento', empresa: 'DNA GTx Bioinformatics', periodo: 'Jun – Set 2024', local: 'Natal, RN',
      descricao: 'Apoiei projetos de bioanálise de bactérias e fungos voltados à medicina personalizada.',
      itens: [
        'Desenvolvi rotinas em Python para manipular, cruzar e visualizar grandes volumes de dados biológicos.',
        'Usei MongoDB para armazenar informações genômicas, melhorando a recuperação e a rastreabilidade.',
        'Trabalhei com pesquisadores para transformar dados biológicos em informação útil ao diagnóstico molecular.',
      ],
      tags: ['Bioinformática', 'Python', 'MongoDB'],
    },
    {
      cargo: 'Vice-Presidente de Negócios', empresa: 'Cápsula Júnior', periodo: 'Jan – Dez 2023', local: 'Natal, RN',
      descricao: 'Responsável pela estratégia comercial e de crescimento: criei o processo comercial do zero, com projetos fechados triplicados e satisfação acima de 90%.',
      itens: [
        'Estruturei o processo da prospecção ao pós-venda, com playbooks e funis de venda.',
        'Treinei e liderei o time com base em taxa de conversão, ticket médio e custo de aquisição de clientes.',
        'Negociei contratos e representei a organização em eventos de negócios.',
        'Introduzi gestão de contas para melhorar retenção, upsell e cross-sell.',
      ],
      tags: ['Processo comercial', 'Desenvolvimento de negócios', 'Liderança'],
    },
    {
      cargo: 'Trainee', empresa: 'Cápsula Júnior', periodo: 'Nov – Dez 2022', local: 'Natal, RN',
      descricao: 'Primeiro contato estruturado com a operação de um negócio e o trabalho em equipes multidisciplinares, ponto de partida para os cargos de liderança seguintes.',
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
