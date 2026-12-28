(function () {
  const STORAGE_KEY = "portfolio_lang";
  const RESUME_PT = "assets/Weslen.curriculo.pdf";
  const RESUME_EN = "assets/Weslen.resume.pdf";

  const translations = {
    pt: {
      // Meta per page
      "meta.home.title": "Weslen Rian Pedro da Silva | Engenharia de Software, Dados e IA",
      "meta.home.desc": "Portfólio de Weslen Rian Pedro da Silva. Engenharia de Software, Engenharia de Dados, Inteligência Artificial aplicada, docência e pesquisa científica.",
      "meta.diplomas.title": "Diplomas | Weslen Rian",
      "meta.diplomas.desc": "Formação acadêmica, graduações, MBAs e mestrado em Ciência da Computação de Weslen Rian Pedro da Silva.",
      "meta.certificados.title": "Certificados | Weslen Rian",
      "meta.certificados.desc": "Acervo de cursos, especializações técnicas e certificações concluídas por Weslen Rian Pedro da Silva.",
      "meta.artigos.title": "Artigos Científicos | Weslen Rian",
      "meta.artigos.desc": "Publicações científicas e pesquisas aplicadas em redes neurais, visão computacional, educação e agricultura de precisão.",

      // Header & Nav
      "brand.ariaTop": "Weslen Rian, voltar ao início",
      "brand.ariaHome": "Weslen Rian, voltar para a página inicial",
      "nav.menuOpen": "Abrir menu de navegação",
      "nav.label": "Navegação principal",
      "nav.home": "Início",
      "nav.about": "Sobre",
      "nav.expertise": "Atuação",
      "nav.stack": "Stack",
      "nav.projects": "Projetos",
      "nav.academic": "Acadêmico",
      "nav.contact": "Contato",
      "nav.diplomas": "Diplomas",
      "nav.certificates": "Certificados",
      "nav.papers": "Artigos",
      "lang.switchAria": "Selecionar idioma",

      // Hero
      "hero.aria": "Apresentação",
      "hero.socialsAria": "Links diretos",
      "hero.avatarAlt": "Avatar 3D de Weslen Rian Pedro da Silva vestindo moletom preto",
      "hero.resumeLabel": "Currículo em PDF",
      "hero.emailLabel": "Enviar e-mail",
      "hero.summary": "Especialista em Dados e IA, mestrando em Ciência da Computação na UTFPR.",
      "hero.cta": "Explorar projetos",

      // Sobre mim
      "about.heading": "Sobre mim",
      "about.p1": 'Sou Weslen Rian Pedro da Silva, graduado em <span class="about-highlight">Engenharia de Software</span> e Análise e Desenvolvimento de Sistemas pela UniCesumar, pós-graduado em <span class="about-highlight">Inteligência Artificial, Data Science e Big Data</span> e em Tecnologia e Inovação Aplicadas ao Agronegócio, e mestrando em <span class="about-highlight">Ciência da Computação na UTFPR</span> com foco em IA.',
      "about.p2": 'Atuo na interseção entre Engenharia de Software, <span class="about-highlight">Engenharia de Dados</span> e Inteligência Artificial aplicada, projetando e sustentando <span class="about-highlight">sistemas corporativos em produção</span>, pipelines analíticos de alto volume, dashboards executivos e fluxos automatizados com <span class="about-highlight">IA generativa</span> que conectam a operação à decisão estratégica.',
      "about.p3": 'Também trago vivência em <span class="about-highlight">docência na área de tecnologia</span>, pesquisa científica em <span class="about-highlight">redes neurais e visão computacional</span> e <span class="about-highlight">liderança comunitária na engenharia</span>, sempre com foco em transformar desafios reais em soluções confiáveis e mensuráveis.',
      "about.resumeCta": "Baixar currículo em PDF",

      // Trajetória resumida
      "traj.aria": "Trajetória resumida",
      "traj.1.label": "Formação atual",
      "traj.1.value": "Mestrado em Ciência da Computação",
      "traj.1.detail": "UTFPR, Ponta Grossa (2026 a 2027)",
      "traj.2.label": "Atuação principal",
      "traj.2.value": "Engenharia de Software, Dados e IA",
      "traj.2.detail": "Liderança técnica, sistemas em produção e automação inteligente",
      "traj.3.label": "Experiência multidisciplinar",
      "traj.3.value": "Análise de Dados e Docência em TI",
      "traj.3.detail": "BI corporativo, ensino técnico em desenvolvimento e pesquisa aplicada",
      "traj.4.label": "Comunidade técnica",
      "traj.4.value": "Ex-Dirigente de Engenharia de Software",
      "traj.4.detail": "CREA-JR-PR, semanas acadêmicas, palestras e ações de cidadania",

      // Conquistas e marcos
      "ms.heading": "Conquistas e marcos",
      "ms.of": "de",
      "ms.timelineAria": "Linha do tempo de conquistas e marcos",
      "ms.m0.meta": "Latinoware · 2023 · Artigo internacional",
      "ms.m0.title": "Pesquisa levada a palco internacional",
      "ms.m0.desc": "Autor do artigo Construindo o Futuro da Educação: guiando o aprendizado com inteligência artificial, publicado e apresentado em um dos maiores congressos internacionais de tecnologia aberta da América Latina.",
      "ms.m0.li1": "Estudo aplicado sobre o uso de inteligência artificial para personalização da aprendizagem.",
      "ms.m0.li2": "Publicação científica internacional conquistada ainda durante a graduação.",
      "ms.m0.link": "Ler artigo do Latinoware (PDF)",
      "ms.m0.step": "Latinoware",

      "ms.m1.meta": "CONBREPRO · 2023 · Artigo nacional",
      "ms.m1.title": "Redes neurais na previsão de falhas mecânicas",
      "ms.m1.desc": "Artigo nacional publicado no Congresso Brasileiro de Engenharia de Produção demonstrando como redes neurais artificiais antecipam falhas em equipamentos mecânicos e elevam a confiabilidade operacional.",
      "ms.m1.li1": "Modelagem preditiva voltada à redução de paradas inesperadas na indústria.",
      "ms.m1.li2": "Integração entre ciência de dados e problemas reais de engenharia de produção.",
      "ms.m1.link": "Ler artigo do CONBREPRO (PDF)",
      "ms.m1.step": "CONBREPRO",

      "ms.m2.meta": "CREA-JR-PR · 2024 a 2025 · Dirigente de Engenharia de Software",
      "ms.m2.title": "Liderança estudantil com impacto técnico e social",
      "ms.m2.desc": "Durante o mandato como Membro Dirigente de Engenharia de Software no CREA-JR-PR, liderei iniciativas com certificação validada que uniram formação técnica e mobilização solidária para a comunidade.",
      "ms.m2.li1": "Palestras Pauta Mínima e organização de semanas acadêmicas e workshops técnicos.",
      "ms.m2.li2": "Registro de Ação de Cidadania: dia solidário para famílias carentes com brinquedos para crianças, palestras e entrega de cestas básicas, além de doações para o Rio Grande do Sul nas enchentes.",
      "ms.m2.li3": "RTA/CREAJR-PR (Registro Técnico Acadêmico) validado ao longo da atuação como dirigente.",
      "ms.m2.step": "CREA-JR-PR",

      "ms.m3.meta": "UniCesumar · 2026 · Prêmio de Melhor TCC",
      "ms.m3.title": "Melhor TCC de Engenharia de Software",
      "ms.m3.desc": "Premiado pelo desenvolvimento de uma solução inteligente de monitoramento de EPIs em ambientes industriais, unindo visão computacional em tempo real e banco de dados estruturado para elevar a segurança operacional.",
      "ms.m3.li1": "Visão computacional aplicada à detecção automática de equipamentos de proteção.",
      "ms.m3.li2": "Persistência analítica estruturada para rastreabilidade e auditoria de segurança.",
      "ms.m3.link": "Ler TCC premiado (PDF)",
      "ms.m3.step": "Melhor TCC",

      "ms.m4.meta": "UTFPR · 2026 a 2027 · Mestrado em Ciência da Computação",
      "ms.m4.title": "Formação contínua em pesquisa e IA aplicada",
      "ms.m4.desc": "Mestrando em Ciência da Computação na UTFPR com foco em Inteligência Artificial, aprofundando pesquisa aplicada, métodos computacionais avançados e soluções inteligentes orientadas a problemas reais.",
      "ms.m4.li1": "Pesquisa de pós-graduação stricto sensu em Inteligência Artificial na UTFPR, campus Ponta Grossa.",
      "ms.m4.li2": "Aprofundamento científico conectado à engenharia de software, ciência de dados e aprendizado de máquina.",
      "ms.m4.step": "Mestrado UTFPR",

      // Atuação técnica e liderança
      "exp.heading": "Atuação técnica e liderança",
      "exp.intro": "Da definição arquitetural à sustentação em produção, conectando liderança técnica, engenharia de dados e inteligência artificial aplicada.",
      "exp.tablistAria": "Áreas de atuação técnica e liderança",
      "exp.toolsAria": "Tecnologias principais",

      "exp.lideranca.tab": "Liderança Técnica e Gestão",
      "exp.lideranca.sub": "Arquitetura, direção técnica e entregas",
      "exp.lideranca.title": "Direção técnica da operação à diretoria",
      "exp.lideranca.metric": "Da arquitetura ao deploy · Liderança técnica ponta a ponta",
      "exp.lideranca.lead": "Condução técnica de iniciativas estratégicas unindo visão de negócio, arquitetura escalável e acompanhamento próximo de cada entrega em produção.",
      "exp.lideranca.li1": "Definição de arquitetura, padrões de código, governança de dados e priorização de roadmap junto a stakeholders e diretoria.",
      "exp.lideranca.li2": "Sustentação e evolução contínua de portfólio de sistemas críticos, conectando times operacionais, analíticos e executivos.",
      "exp.lideranca.li3": "Mentoria técnica, revisão de soluções e histórico de liderança estudantil e comunitária na Engenharia de Software.",

      "exp.ia.tab": "Inteligência Artificial Aplicada",
      "exp.ia.sub": "LLMs, agentes e visão computacional",
      "exp.ia.title": "Decisões rápidas com IA generativa em produção",
      "exp.ia.metric": "LLMs · Agentes autônomos · Visão computacional",
      "exp.ia.lead": "Aplicação prática de modelos de linguagem e visão computacional para automatizar triagem, gerar insights executivos e reduzir esforço manual em processos críticos.",
      "exp.ia.li1": "Fluxos automatizados com OpenAI API e n8n para curadoria diária e envio de relatórios executivos.",
      "exp.ia.li2": "Pré-análise logística e identificação de padrões operacionais diretamente a partir de dados corporativos.",
      "exp.ia.li3": "Pipelines inteligentes para enriquecimento de dados, agentes de IA e análise preditiva.",

      "exp.dados.tab": "Engenharia de Dados e Automação",
      "exp.dados.sub": "Pipelines ETL/ELT e integrações",
      "exp.dados.title": "Pipelines confiáveis para dados em alta escala",
      "exp.dados.metric": "ETL e ELT · Integração multi-banco · Orquestração",
      "exp.dados.lead": "Arquitetura de fluxos de dados resilientes que consolidam fontes operacionais, legadas e em nuvem com governança, rastreabilidade e baixa latência.",
      "exp.dados.li1": "Desenvolvimento de pipelines ETL e ELT para dados logísticos, telemetria e bases industriais.",
      "exp.dados.li2": "Automação de processos recorrentes com Power Automate, n8n e scripts em Python.",
      "exp.dados.li3": "Integração de PostgreSQL, SQL Server, Progress/OpenEdge, MySQL e APIs em arquiteturas centralizadas.",

      "exp.bi.tab": "Business Intelligence e Analytics",
      "exp.bi.sub": "Dashboards executivos e performance",
      "exp.bi.title": "Indicadores executivos com leitura imediata",
      "exp.bi.metric": "De 8h para 15min · Bases com milhões de registros",
      "exp.bi.lead": "Transformação de grandes volumes brutos em painéis gerenciais claros, rápidos e confiáveis para acelerar decisões táticas e estratégicas.",
      "exp.bi.li1": "Dashboards executivos em tempo real para KPIs logísticos, produtividade agrícola e controle de risco.",
      "exp.bi.li2": "Consultas SQL avançadas com CTEs e modelagem analítica para bases com milhões de registros.",
      "exp.bi.li3": "Migração e otimização de Dataflows reduzindo atualizações de horas para minutos.",

      "exp.fullstack.tab": "Arquitetura e Sistemas Full Stack",
      "exp.fullstack.sub": "Plataformas críticas em produção",
      "exp.fullstack.title": "Sistemas corporativos sustentados em produção",
      "exp.fullstack.metric": "End-to-end · Rastreabilidade · Alta disponibilidade",
      "exp.fullstack.lead": "Desenvolvimento completo de plataformas web modernas com tipagem forte, controle de acesso granular, documentação clara e operação contínua em produção.",
      "exp.fullstack.li1": "Aplicações full stack escaláveis com Next.js, React, TypeScript, tRPC e Prisma ORM.",
      "exp.fullstack.li2": "Soluções de rastreabilidade, geolocalização, controle operacional e auditoria com controle de acesso.",
      "exp.fullstack.li3": "Levantamento de requisitos, modelagem UML e DER, documentação técnica e operação com Docker e PM2.",

      "exp.pesquisa.tab": "Pesquisa, Inovação e Docência",
      "exp.pesquisa.sub": "Ciência aplicada e ensino em TI",
      "exp.pesquisa.title": "Rigor científico aplicado a problemas reais",
      "exp.pesquisa.metric": "Artigos publicados · Mestrado UTFPR · Ensino técnico",
      "exp.pesquisa.lead": "Produção acadêmica e sala de aula caminhando juntas para transformar teoria computacional em conhecimento acessível e impacto industrial mensurável.",
      "exp.pesquisa.li1": "Pesquisas em redes neurais artificiais, visão computacional e análise preditiva aplicadas à indústria e agricultura.",
      "exp.pesquisa.li2": "Autoria de artigos científicos publicados em eventos nacionais e internacionais.",
      "exp.pesquisa.li3": "Docência em Análise de Sistemas, Banco de Dados e Desenvolvimento Mobile com metodologias ativas.",

      // Stack
      "stack.heading": "Stack e ferramentas",
      "stack.aria": "Principais tecnologias e ferramentas",

      // Projetos
      "proj.heading": "Projetos estratégicos",
      "proj.filterAria": "Filtrar projetos por área",
      "proj.filter.all": "Todos",
      "proj.filter.aiData": "IA e Dados",
      "proj.filter.fullstack": "Full Stack e Operações",
      "proj.filter.biCloud": "BI e Cloud",
      "proj.carouselAria": "Carrossel de projetos estratégicos",
      "proj.prevAria": "Projeto anterior",
      "proj.nextAria": "Próximo projeto",
      "proj.detailsBtn": "Ver detalhes técnicos",
      "proj.of": "de",
      "proj.techAria": "Tecnologias utilizadas",
      "proj.openDetailsPrefix": "Abrir detalhes técnicos de ",
      "proj.goToSlide": "Ir para projeto",

      // Modal Projeto
      "modal.closeDetails": "Fechar detalhes do projeto",
      "modal.close": "Fechar",
      "modal.overview": "Visão geral",
      "modal.role": "Minha atuação",
      "modal.tech": "Tecnologias utilizadas",
      "modal.confidentiality": "<strong>Nota de confidencialidade:</strong> O código-fonte deste sistema é de propriedade corporativa e não pode ser compartilhado publicamente. O diagrama apresentado ilustra a arquitetura funcional do projeto.",

      // Acadêmico (Home)
      "acad.heading": "Formação e produção acadêmica",
      "acad.diplomas.title": "Diplomas e titulações",
      "acad.diplomas.desc": "Mestrado em andamento na UTFPR, graduação em Engenharia de Software, tecnólogo em ADS e dois MBAs validados.",
      "acad.diplomas.cta": "Ver diplomas",
      "acad.certs.title": "Certificados e especializações",
      "acad.certs.desc": "Acervo de cursos técnicos, congressos, palestras e capacitações contínuas em software, dados e inovação.",
      "acad.certs.cta": "Ver certificados",
      "acad.papers.title": "Artigos científicos",
      "acad.papers.desc": "Publicações nacionais e internacionais em redes neurais, visão computacional, inteligência artificial na educação e gestão agrícola.",
      "acad.papers.cta": "Ver artigos",

      // Footer
      "footer.heading": "Vamos conversar sobre seu próximo projeto",
      "footer.lead": "Disponível para projetos em Engenharia de Software, arquitetura de dados, automação com IA e parcerias acadêmicas a partir de Ponta Grossa, PR.",
      "footer.sendEmail": "Enviar e-mail",
      "footer.copyEmail": "Copiar e-mail",
      "footer.emailCopied": "E-mail copiado!",
      "footer.colProfiles": "Perfis e documentos",
      "footer.colArchive": "Acervo",
      "footer.resumePdf": "Currículo em PDF",
      "footer.papers": "Artigos científicos",
      "footer.backToTop": "Voltar ao topo",

      // Subpágina Diplomas
      "diplomas.title": "Diplomas",
      "diplomas.lead": "Formação acadêmica em computação, engenharia de software, inteligência artificial e inovação aplicada, com documentos validados para consulta direta.",
      "diplomas.msc.title": "Ciência da Computação",
      "diplomas.msc.meta": "Mestrado · UTFPR · Mar 2026 a Dez 2027",
      "diplomas.inProgress": "Em andamento",
      "diplomas.se.title": "Engenharia de Software",
      "diplomas.se.meta": "Graduação · UniCesumar · Diploma validado",
      "diplomas.ads.title": "Análise e Desenvolvimento de Sistemas",
      "diplomas.ads.meta": "Tecnólogo · UniCesumar · Diploma validado",
      "diplomas.mbaAi.title": "MBA em Tecnologia para Negócios: AI, Data Science e Big Data",
      "diplomas.mbaAi.meta": "MBA · Faculdade Líbano · Diploma validado",
      "diplomas.mbaAgro.title": "Tecnologia e Inovação Aplicadas ao Agronegócio",
      "diplomas.mbaAgro.meta": "MBA · Faculdade Líbano · Diploma validado",
      "diplomas.view": "Visualizar diploma",
      "diplomas.modalTitle": "Visualização do diploma",

      // Subpágina Certificados
      "certs.title": "Certificados",
      "certs.lead": "Cursos técnicos, treinamentos em inteligência artificial, banco de dados, programação e gestão ágil disponíveis para leitura imediata.",
      "certs.filterAria": "Filtrar certificados por área",
      "certs.filter.all": "Todos",
      "certs.filter.aiData": "IA e dados",
      "certs.filter.agile": "Agilidade e gestão",
      "certs.filter.prog": "Programação e pesquisa",
      "certs.singular": "certificado",
      "certs.plural": "certificados",
      "certs.verifiedCourse": "Curso validado",
      "certs.view": "Visualizar certificado",
      "certs.modalTitle": "Visualização do certificado",

      // Subpágina Artigos
      "artigos.title": "Artigos científicos",
      "artigos.lead": "Produção acadêmica em inteligência artificial, visão computacional, manutenção preditiva e gestão agrícola.",
      "artigos.a1.meta": "CONBREPRO · 2023 · Artigo nacional · Artigo publicado",
      "artigos.a2.meta": "Latinoware · 2023 · Publicação internacional · Artigo publicado",
      "artigos.a3.meta": "EVEN3 · 2025 · PIBIC · Artigo publicado",
      "artigos.a4.meta": "EVEN3 · 2025 · TCC · Buscando congressos",
      "artigos.view": "Visualizar artigo",
      "artigos.modalTitle": "Visualização do artigo"
    },

    en: {
      // Meta per page
      "meta.home.title": "Weslen Rian Pedro da Silva | Software Engineering, Data & AI",
      "meta.home.desc": "Portfolio of Weslen Rian Pedro da Silva. Software Engineering, Data Engineering, Applied Artificial Intelligence, teaching, and scientific research.",
      "meta.diplomas.title": "Diplomas | Weslen Rian",
      "meta.diplomas.desc": "Academic background, bachelor's degrees, MBAs, and M.Sc. in Computer Science of Weslen Rian Pedro da Silva.",
      "meta.certificados.title": "Certificates | Weslen Rian",
      "meta.certificados.desc": "Collection of technical courses, specializations, and certifications completed by Weslen Rian Pedro da Silva.",
      "meta.artigos.title": "Scientific Papers | Weslen Rian",
      "meta.artigos.desc": "Scientific publications and applied research in neural networks, computer vision, education, and precision agriculture.",

      // Header & Nav
      "brand.ariaTop": "Weslen Rian, back to top",
      "brand.ariaHome": "Weslen Rian, back to home page",
      "nav.menuOpen": "Open navigation menu",
      "nav.label": "Main navigation",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.expertise": "Expertise",
      "nav.stack": "Stack",
      "nav.projects": "Projects",
      "nav.academic": "Academic",
      "nav.contact": "Contact",
      "nav.diplomas": "Diplomas",
      "nav.certificates": "Certificates",
      "nav.papers": "Papers",
      "lang.switchAria": "Select language",

      // Hero
      "hero.aria": "Introduction",
      "hero.socialsAria": "Direct links",
      "hero.avatarAlt": "3D avatar of Weslen Rian Pedro da Silva wearing a black hoodie",
      "hero.resumeLabel": "Resume (PDF)",
      "hero.emailLabel": "Send email",
      "hero.summary": "Data & AI Specialist, M.Sc. candidate in Computer Science at UTFPR.",
      "hero.cta": "Explore projects",

      // About me
      "about.heading": "About me",
      "about.p1": 'I am Weslen Rian Pedro da Silva, holding degrees in <span class="about-highlight">Software Engineering</span> and Systems Analysis & Development from UniCesumar, postgraduate MBAs in <span class="about-highlight">Artificial Intelligence, Data Science & Big Data</span> and in Technology & Innovation for Agribusiness, and an M.Sc. candidate in <span class="about-highlight">Computer Science at UTFPR</span> focused on AI.',
      "about.p2": 'I work at the intersection of Software Engineering, <span class="about-highlight">Data Engineering</span>, and Applied Artificial Intelligence, designing and sustaining <span class="about-highlight">enterprise systems in production</span>, high-volume analytics pipelines, executive dashboards, and automated <span class="about-highlight">generative AI</span> workflows that connect operations to strategic decisions.',
      "about.p3": 'I also bring experience in <span class="about-highlight">technology teaching</span>, scientific research in <span class="about-highlight">neural networks and computer vision</span>, and <span class="about-highlight">engineering community leadership</span>, always focused on turning real-world challenges into reliable, measurable solutions.',
      "about.resumeCta": "Download resume (PDF)",

      // Quick trajectory summary
      "traj.aria": "Summary trajectory",
      "traj.1.label": "Current degree",
      "traj.1.value": "M.Sc. in Computer Science",
      "traj.1.detail": "UTFPR, Ponta Grossa (2026 to 2027)",
      "traj.2.label": "Core focus",
      "traj.2.value": "Software, Data & AI Engineering",
      "traj.2.detail": "Technical leadership, production systems, and intelligent automation",
      "traj.3.label": "Multidisciplinary background",
      "traj.3.value": "Data Analysis & IT Teaching",
      "traj.3.detail": "Corporate BI, technical software instruction, and applied research",
      "traj.4.label": "Tech community",
      "traj.4.value": "Former Software Engineering Officer",
      "traj.4.detail": "CREA-JR-PR, academic weeks, talks, and social impact initiatives",

      // Milestones
      "ms.heading": "Milestones & achievements",
      "ms.of": "of",
      "ms.timelineAria": "Timeline of milestones and achievements",
      "ms.m0.meta": "Latinoware · 2023 · International paper",
      "ms.m0.title": "Research presented on an international stage",
      "ms.m0.desc": "Author of Building the Future of Education: guiding learning with artificial intelligence, published and presented at one of Latin America's largest international open-technology conferences.",
      "ms.m0.li1": "Applied study on using artificial intelligence to personalize learning paths.",
      "ms.m0.li2": "International scientific publication achieved while still completing undergraduate studies.",
      "ms.m0.link": "Read Latinoware paper (PDF)",
      "ms.m0.step": "Latinoware",

      "ms.m1.meta": "CONBREPRO · 2023 · National paper",
      "ms.m1.title": "Neural networks for mechanical failure prediction",
      "ms.m1.desc": "National paper published at the Brazilian Congress of Production Engineering demonstrating how artificial neural networks anticipate failures in mechanical equipment and increase operational reliability.",
      "ms.m1.li1": "Predictive modeling aimed at reducing unexpected industrial downtime.",
      "ms.m1.li2": "Integration of data science with real-world production engineering problems.",
      "ms.m1.link": "Read CONBREPRO paper (PDF)",
      "ms.m1.step": "CONBREPRO",

      "ms.m2.meta": "CREA-JR-PR · 2024 to 2025 · Software Engineering Officer",
      "ms.m2.title": "Student leadership with technical and social impact",
      "ms.m2.desc": "During my term as Software Engineering Officer at CREA-JR-PR, I led validated initiatives combining technical education with community solidarity.",
      "ms.m2.li1": "Minimum Agenda talks and organization of academic weeks and technical workshops.",
      "ms.m2.li2": "Citizenship Action Record: solidarity day for families in need with toys for children, talks, and food baskets, plus flood relief donations for Rio Grande do Sul.",
      "ms.m2.li3": "Validated RTA/CREAJR-PR (Academic Technical Record) throughout the officer term.",
      "ms.m2.step": "CREA-JR-PR",

      "ms.m3.meta": "UniCesumar · 2026 · Best Thesis Award",
      "ms.m3.title": "Best Software Engineering Thesis",
      "ms.m3.desc": "Awarded for developing an intelligent PPE monitoring solution for industrial environments, uniting real-time computer vision and structured databases to raise workplace safety.",
      "ms.m3.li1": "Computer vision applied to automatic detection of protective equipment.",
      "ms.m3.li2": "Structured analytical storage for traceability and safety auditing.",
      "ms.m3.link": "Read awarded thesis (PDF)",
      "ms.m3.step": "Best Thesis",

      "ms.m4.meta": "UTFPR · 2026 to 2027 · M.Sc. in Computer Science",
      "ms.m4.title": "Continuous growth in research and applied AI",
      "ms.m4.desc": "M.Sc. candidate in Computer Science at UTFPR focusing on Artificial Intelligence, advancing applied research, computational methods, and intelligent solutions oriented toward real-world problems.",
      "ms.m4.li1": "Graduate research in Artificial Intelligence at UTFPR, Ponta Grossa campus.",
      "ms.m4.li2": "Scientific depth bridging software engineering, data science, and machine learning.",
      "ms.m4.step": "UTFPR Master's",

      // Expertise & Leadership
      "exp.heading": "Technical leadership & solutions",
      "exp.intro": "From architectural direction to production ownership, connecting technical leadership, data engineering, and applied artificial intelligence.",
      "exp.tablistAria": "Technical leadership and expertise areas",
      "exp.toolsAria": "Core technologies",

      "exp.lideranca.tab": "Technical Leadership & Delivery",
      "exp.lideranca.sub": "Architecture, direction, and ownership",
      "exp.lideranca.title": "Technical direction from operations to leadership",
      "exp.lideranca.metric": "Architecture to deploy · End-to-end technical ownership",
      "exp.lideranca.lead": "Leading strategic initiatives by aligning business goals, scalable architecture, and hands-on oversight of every release in production.",
      "exp.lideranca.li1": "Architecture definition, coding standards, data governance, and roadmap prioritization alongside stakeholders and executives.",
      "exp.lideranca.li2": "Ongoing maintenance and evolution of mission-critical systems connecting operational, analytical, and executive teams.",
      "exp.lideranca.li3": "Technical mentoring, design reviews, and a proven track record of student and community leadership in Software Engineering.",

      "exp.ia.tab": "Applied Artificial Intelligence",
      "exp.ia.sub": "LLMs, agents, and computer vision",
      "exp.ia.title": "Faster decisions with generative AI in production",
      "exp.ia.metric": "LLMs · Autonomous agents · Computer vision",
      "exp.ia.lead": "Practical application of language models and computer vision to automate triage, surface executive insights, and reduce manual workload across critical workflows.",
      "exp.ia.li1": "Automated workflows with OpenAI API and n8n for daily curation and executive report delivery.",
      "exp.ia.li2": "Logistics pre-analysis and operational pattern detection directly from corporate data.",
      "exp.ia.li3": "Intelligent pipelines for data enrichment, AI agents, and predictive analytics.",

      "exp.dados.tab": "Data Engineering & Automation",
      "exp.dados.sub": "ETL/ELT pipelines and integrations",
      "exp.dados.title": "Reliable pipelines for high-scale data",
      "exp.dados.metric": "ETL & ELT · Multi-database integration · Orchestration",
      "exp.dados.lead": "Design of resilient data pipelines consolidating operational, legacy, and cloud sources with governance, traceability, and low latency.",
      "exp.dados.li1": "Development of ETL and ELT pipelines for logistics data, telemetry, and industrial databases.",
      "exp.dados.li2": "Automation of recurring workflows with Power Automate, n8n, and Python scripts.",
      "exp.dados.li3": "Integration of PostgreSQL, SQL Server, Progress/OpenEdge, MySQL, and APIs into centralized architectures.",

      "exp.bi.tab": "Business Intelligence & Analytics",
      "exp.bi.sub": "Executive dashboards and performance",
      "exp.bi.title": "Executive metrics built for instant reading",
      "exp.bi.metric": "8h down to 15min · Multi-million-row datasets",
      "exp.bi.lead": "Turning high-volume raw data into clear, fast, and dependable management dashboards that accelerate tactical and strategic decisions.",
      "exp.bi.li1": "Real-time executive dashboards for logistics KPIs, agricultural productivity, and risk control.",
      "exp.bi.li2": "Advanced SQL queries with CTEs and analytical modeling for multi-million-row datasets.",
      "exp.bi.li3": "Dataflow migration and tuning cutting refresh times from hours to minutes.",

      "exp.fullstack.tab": "Full Stack Architecture & Systems",
      "exp.fullstack.sub": "Mission-critical production platforms",
      "exp.fullstack.title": "Enterprise systems sustained in production",
      "exp.fullstack.metric": "End-to-end · Traceability · High availability",
      "exp.fullstack.lead": "End-to-end delivery of modern web platforms with strict typing, granular access control, clear documentation, and continuous production operations.",
      "exp.fullstack.li1": "Scalable full stack applications with Next.js, React, TypeScript, tRPC, and Prisma ORM.",
      "exp.fullstack.li2": "Traceability, geolocation, operational control, and audit solutions with role-based access.",
      "exp.fullstack.li3": "Requirements gathering, UML and ERD modeling, technical documentation, and Docker/PM2 operations.",

      "exp.pesquisa.tab": "Research, Innovation & Teaching",
      "exp.pesquisa.sub": "Applied science and IT instruction",
      "exp.pesquisa.title": "Scientific rigor applied to real problems",
      "exp.pesquisa.metric": "Published papers · UTFPR M.Sc. · Technical teaching",
      "exp.pesquisa.lead": "Academic research and teaching moving together to turn computational theory into accessible knowledge and measurable industrial impact.",
      "exp.pesquisa.li1": "Research in artificial neural networks, computer vision, and predictive analytics for industry and agriculture.",
      "exp.pesquisa.li2": "Authorship of scientific papers published at national and international venues.",
      "exp.pesquisa.li3": "Teaching Systems Analysis, Databases, and Mobile Development with active learning methods.",

      // Stack
      "stack.heading": "Tech stack & tools",
      "stack.aria": "Core technologies and tools",

      // Projects
      "proj.heading": "Featured projects",
      "proj.filterAria": "Filter projects by area",
      "proj.filter.all": "All",
      "proj.filter.aiData": "AI & Data",
      "proj.filter.fullstack": "Full Stack & Ops",
      "proj.filter.biCloud": "BI & Cloud",
      "proj.carouselAria": "Featured projects carousel",
      "proj.prevAria": "Previous project",
      "proj.nextAria": "Next project",
      "proj.detailsBtn": "View technical details",
      "proj.of": "of",
      "proj.techAria": "Technologies used",
      "proj.openDetailsPrefix": "Open technical details for ",
      "proj.goToSlide": "Go to project",

      // Project Modal
      "modal.closeDetails": "Close project details",
      "modal.close": "Close",
      "modal.overview": "Overview",
      "modal.role": "My role",
      "modal.tech": "Technologies used",
      "modal.confidentiality": "<strong>Confidentiality note:</strong> The source code for this system is corporate property and cannot be shared publicly. The diagram illustrates the project's functional architecture.",

      // Academic (Home)
      "acad.heading": "Education & academic production",
      "acad.diplomas.title": "Diplomas & degrees",
      "acad.diplomas.desc": "Ongoing M.Sc. at UTFPR, Software Engineering degree, Systems Analysis degree, and two validated MBAs.",
      "acad.diplomas.cta": "View diplomas",
      "acad.certs.title": "Certificates & specializations",
      "acad.certs.desc": "Archive of technical courses, conferences, talks, and continuous learning in software, data, and innovation.",
      "acad.certs.cta": "View certificates",
      "acad.papers.title": "Scientific papers",
      "acad.papers.desc": "National and international publications in neural networks, computer vision, AI in education, and agribusiness management.",
      "acad.papers.cta": "View papers",

      // Footer
      "footer.heading": "Let's talk about your next project",
      "footer.lead": "Available for Software Engineering, data architecture, AI automation projects, and academic collaborations from Ponta Grossa, PR, Brazil.",
      "footer.sendEmail": "Send email",
      "footer.copyEmail": "Copy email",
      "footer.emailCopied": "Email copied!",
      "footer.colProfiles": "Profiles & documents",
      "footer.colArchive": "Archive",
      "footer.resumePdf": "Resume (PDF)",
      "footer.papers": "Scientific papers",
      "footer.backToTop": "Back to top",

      // Diplomas Subpage
      "diplomas.title": "Diplomas",
      "diplomas.lead": "Academic background in computer science, software engineering, artificial intelligence, and applied innovation, with validated documents available for direct viewing.",
      "diplomas.msc.title": "Computer Science",
      "diplomas.msc.meta": "M.Sc. · UTFPR · Mar 2026 to Dec 2027",
      "diplomas.inProgress": "In progress",
      "diplomas.se.title": "Software Engineering",
      "diplomas.se.meta": "B.Sc. · UniCesumar · Validated diploma",
      "diplomas.ads.title": "Systems Analysis & Development",
      "diplomas.ads.meta": "Degree · UniCesumar · Validated diploma",
      "diplomas.mbaAi.title": "MBA in Business Technology: AI, Data Science & Big Data",
      "diplomas.mbaAi.meta": "MBA · Faculdade Líbano · Validated diploma",
      "diplomas.mbaAgro.title": "Technology & Innovation Applied to Agribusiness",
      "diplomas.mbaAgro.meta": "MBA · Faculdade Líbano · Validated diploma",
      "diplomas.view": "View diploma",
      "diplomas.modalTitle": "Diploma preview",

      // Certificates Subpage
      "certs.title": "Certificates",
      "certs.lead": "Technical courses and training in artificial intelligence, databases, programming, and agile management available for immediate reading.",
      "certs.filterAria": "Filter certificates by area",
      "certs.filter.all": "All",
      "certs.filter.aiData": "AI & data",
      "certs.filter.agile": "Agile & leadership",
      "certs.filter.prog": "Programming & research",
      "certs.singular": "certificate",
      "certs.plural": "certificates",
      "certs.verifiedCourse": "Verified course",
      "certs.view": "View certificate",
      "certs.modalTitle": "Certificate preview",

      // Papers Subpage
      "artigos.title": "Scientific papers",
      "artigos.lead": "Academic production in artificial intelligence, computer vision, predictive maintenance, and agricultural management.",
      "artigos.a1.meta": "CONBREPRO · 2023 · National paper · Published",
      "artigos.a2.meta": "Latinoware · 2023 · International publication · Published",
      "artigos.a3.meta": "EVEN3 · 2025 · PIBIC · Published",
      "artigos.a4.meta": "EVEN3 · 2025 · Senior Thesis · Submitting to conferences",
      "artigos.view": "View paper",
      "artigos.modalTitle": "Paper preview"
    }
  };

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get("lang") || "").toLowerCase();
      if (q === "en" || q === "pt") {
        window.localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      const saved = (window.localStorage.getItem(STORAGE_KEY) || "").toLowerCase();
      if (saved === "en" || saved === "pt") return saved;
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
    return "pt";
  }

  let currentLang = resolveInitialLang();

  function t(key) {
    const dict = translations[currentLang] || translations.pt;
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    return translations.pt[key] || key;
  }

  function applyTranslations(lang) {
    currentLang = lang === "en" ? "en" : "pt";
    document.documentElement.lang = currentLang === "en" ? "en" : "pt-BR";

    const page = (document.body && document.body.dataset.page) || "home";
    const metaTitle = t(`meta.${page}.title`);
    const metaDesc = t(`meta.${page}.desc`);
    if (metaTitle && metaTitle !== `meta.${page}.title`) {
      document.title = metaTitle;
    }
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl && metaDesc && metaDesc !== `meta.${page}.desc`) {
      descEl.setAttribute("content", metaDesc);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (key) el.setAttribute("title", t(key));
    });

    const resumeHref = currentLang === "en" ? RESUME_EN : RESUME_PT;
    document.querySelectorAll("[data-resume-link]").forEach((el) => {
      el.setAttribute("href", resumeHref);
    });

    document.querySelectorAll(".lang-btn[data-lang-btn]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang-btn") === currentLang;
      btn.setAttribute("aria-pressed", String(isMatch));
    });
  }

  function setLang(lang) {
    const normalized = lang === "en" ? "en" : "pt";
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch (_) {
      // Ignore storage errors
    }
    applyTranslations(normalized);
    window.dispatchEvent(
      new CustomEvent("portfolio:langchange", { detail: { lang: normalized } })
    );
  }

  function getLang() {
    return currentLang;
  }

  window.PortfolioI18n = { getLang, setLang, t, applyTranslations };

  document.querySelectorAll(".lang-btn[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang-btn");
      if (next && next !== currentLang) {
        setLang(next);
      }
    });
  });

  applyTranslations(currentLang);
})();

