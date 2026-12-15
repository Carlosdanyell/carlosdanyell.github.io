// Textos em português (idioma padrão). O inglês em en.ts segue exatamente esta forma.

export const pt = {
  htmlLang: 'pt-BR',
  meta: {
    title: 'Carlos Danyell da Silva · Contador | CRC-PR',
    description:
      'Portfólio de Carlos Danyell da Silva, contador (CRC-PR) com foco em auditoria e controles internos e base em desenvolvimento web e mobile.',
  },
  months: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  present: 'atual',
  a11y: {
    skip: 'Pular para o conteúdo',
    mainNav: 'Navegação principal',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    toLight: 'Ativar tema claro',
    toDark: 'Ativar tema escuro',
    switchLang: 'Switch to English',
    newTab: '(abre em nova aba)',
    backToTop: 'Voltar ao topo',
    home: 'Carlos Danyell, início',
  },
  nav: {
    about: 'Sobre',
    experience: 'Experiência',
    projects: 'Projetos',
    skills: 'Competências',
    education: 'Formação',
    contact: 'Contato',
  },
  hero: {
    portfolio: 'Portfólio profissional',
    disciplines: ['Contabilidade.', 'Controles.', 'Automação.'],
    role: 'Contador | CRC-PR',
    name: 'Carlos Danyell da Silva',
    tagline: 'Contabilidade, controles internos e automação de processos contábeis.',
    ctaProjects: 'Ver projetos',
    ctaResume: 'Baixar currículo',
    record: {
      title: 'Ficha',
      rows: [
        ['Registro', 'CRC-PR 084091/O-8'],
        ['Atuação', 'Assistente de contabilidade'],
        ['Objetivo', 'Contabilidade, auditoria e controles internos'],
        ['Formação', 'Pós em Contabilidade, Perícia e Auditoria'],
        ['Base', 'Cornélio Procópio – PR · disponível para mudança'],
      ],
    },
    scroll: 'Rolar para a seção Sobre',
  },
  about: {
    title: 'Rigor contábil, com base técnica para construir as próprias ferramentas.',
    paragraphs: [
      'Sou contador registrado no CRC-PR e trabalho como assistente de contabilidade em uma indústria de grande porte com controladoria norte-americana. No dia a dia, cuido de conciliações contábeis, do fechamento mensal, das obrigações acessórias federais e da preparação de evidências para testes de controles internos (SOX).',
      'Comecei no setor público, na Prefeitura de Nova Santa Bárbara, onde passei de estagiário a chefe da Divisão de Tributação. Sou pós-graduado em Contabilidade, Perícia e Auditoria, com o objetivo de atuar em contabilidade, auditoria e controles internos.',
      'Em paralelo, desenvolvo aplicações web e mobile. Essa base técnica me permite enxergar como os dados contábeis são gerados e transformados, e construir ferramentas que tornam conferências mais rápidas e rastreáveis.',
    ],
    stats: {
      years: 'anos na área contábil e pública',
      projects: 'projetos próprios',
      certs: 'certificações',
    },
    portraitAlt: 'Foto de Carlos Danyell da Silva',
    monogramLabel: 'Monograma CD',
  },
  experience: {
    title: 'Trajetória profissional',
    lead: 'Da administração pública à contabilidade industrial, com foco crescente em controles internos.',
    jobs: {
      comtrafo: {
        company: 'Comtrafo Indústria de Transformadores Elétricos S.A.',
        sector: 'Indústria · controladoria norte-americana',
        roles: [
          {
            title: 'Assistente de Contabilidade',
            bullets: [
              'Conciliações contábeis de folha de pagamento e provisões, revenue cut-off, tributos federais e contas a receber (PECLD)',
              'Atendimento à auditoria externa e à controladora (SOX / Key Report Testing)',
              'Fechamento contábil mensal, reclassificações e relatórios gerenciais',
            ],
          },
        ],
      },
      eletrotrafo: {
        company: 'Eletrotrafo Produtos Elétricos Ltda.',
        sector: 'Indústria',
        roles: [
          { title: 'Assistente de Contabilidade', bullets: [] },
          { title: 'Auxiliar de Contabilidade', bullets: [] },
        ],
        /** Atividades dos dois cargos, como no currículo. */
        bullets: [
          'Conciliações, fechamento, relatórios gerenciais e obrigações acessórias (ECD e ECF)',
          'Controle de arrendamentos mercantis (IFRS 16), despesas antecipadas e instrumentos financeiros (empréstimos e swap)',
        ],
      },
      prefeitura: {
        company: 'Prefeitura Municipal de Nova Santa Bárbara',
        sector: 'Setor público',
        roles: [
          { title: 'Chefe da Divisão de Tributação', bullets: [] },
          { title: 'Estagiário', bullets: [] },
        ],
      },
      cw: {
        company: 'CW Distribuidora de Bebidas',
        sector: 'Distribuição',
        roles: [{ title: 'Atendimento ao cliente', bullets: [] }],
      },
    },
  },
  projects: {
    title: 'Projetos selecionados',
    lead: 'Aplicações que construí do zero, do aplicativo de finanças pessoais a ferramentas pensadas para a rotina contábil.',
    details: 'Ver detalhes',
    detailsOf: 'Ver detalhes do projeto',
    live: 'Ver site',
    play: 'Jogar',
    code: 'Código',
    download: 'Baixar APK',
    apkNote: 'Para Android. Na instalação, o celular pede permissão para instalar apps de fora da Play Store.',
    close: 'Fechar',
    highlights: 'Destaques',
    stack: 'Tecnologias',
    gallery: 'Galeria',
    prev: 'Imagem anterior',
    next: 'Próxima imagem',
    showImage: 'Mostrar imagem',
    screens: 'Telas',
    pauseScreens: 'Pausar a troca de telas',
    playScreens: 'Retomar a troca de telas',
    fictional: 'Capturas com dados fictícios.',
    items: {
      devfinance: {
        name: 'DevFinance',
        kind: 'Aplicativo mobile',
        summary:
          'Aplicativo de finanças pessoais com registro de receitas e despesas, cadastro de cartões, orçamentos com análise de gastos, saldo projetado e indicador de saúde financeira.',
        highlights: [
          'Receitas e despesas por categoria, incluindo compras parceladas',
          'Cartões de crédito, débito e benefício, com gastos por cartão',
          'Orçamentos mensais por categoria, com alerta de limite',
          'Saldo projetado a partir dos lançamentos futuros',
          'Indicadores de saúde financeira: poupança, aderência ao orçamento, renda comprometida e compromissos cobertos',
          'API própria em Node.js com Express, Prisma e SQLite',
        ],
        shots: {
          '01-inicio': 'Tela inicial com saldo atual, receitas e despesas do mês e últimas movimentações',
          '02-planejamento': 'Planejamento com orçamento por categoria e barras de consumo do limite',
          '03-cartoes': 'Cartões com gasto mensal e lista de compras do cartão selecionado',
          '04-saude-financeira': 'Quatro indicadores de saúde financeira do período escolhido',
          '05-projecao': 'Projeção do saldo até a data escolhida, com os compromissos do período',
          '06-resumo': 'Resumo do mês com gráfico de receitas, despesas e balanço',
        },
      },
      devcount: {
        name: 'devcount',
        kind: 'Landing page',
        summary: 'Landing page criada do zero para praticar HTML, CSS e JavaScript.',
        highlights: [
          'Seções de serviços, funcionamento, depoimentos, perguntas frequentes e contato',
          'Layout responsivo, do celular ao desktop',
          'Publicada no GitHub Pages',
        ],
        shots: {
          '01-inicio': 'Topo da landing page com chamada principal, destaques do serviço e ilustração',
          '02-servicos': 'Seção de serviços em cards, com o que cada um inclui',
          '03-como-funciona': 'Seção que explica como o trabalho funciona, em três etapas',
          '04-contato': 'Formulário de contato e canais de atendimento',
          '05-mobile': 'Versão para celular do topo da página',
        },
      },
      auditanalyzer: {
        name: 'AuditAnalyzer',
        kind: 'Plataforma web · Auditoria',
        summary:
          'Plataforma de análises contábeis do TOTVS Protheus que roda inteira no navegador. Quatro ferramentas (log de auditoria CFGR700, integridade da CT2, conciliador da folha e plano de contas) leem as extrações do sistema e geram papéis de trabalho em Excel para auditoria interna e SOX.',
        highlights: [
          'Log de auditoria (CFGR700): exclusões, alterações, postagens e documentos desbalanceados, por período e por origem, com segregação de funções e justificativas',
          'Integridade da CT2: débito e crédito por documento, lote e dia, testes de consistência, conferência contra o plano de contas e Achados com o motivo de cada ocorrência; lê .xlsx ou o XML do Protheus',
          'Conciliador: confronta a folha de pagamento (GPER040) com o razão (CTBR400), conta a conta, e explica cada diferença; lê TXT, XML ou PDF',
          'Plano de contas: valida as tabelas CT1 e CVD (hierarquia e vínculo com o plano referencial da ECD) e gera a planilha com a hierarquia agrupada por nível',
          'Papéis de trabalho amarrados por fórmulas, em português ou inglês; arquivos de até cerca de 1 milhão de linhas lidos em fluxo, num Web Worker',
          'Nenhum dado sai da máquina: sem servidor nem chamadas de rede, com SHA-256 dos arquivos, verificações que bloqueiam a exportação e testes sintéticos e ponta a ponta no CI',
        ],
        shots: {
          '01-inicio':
            'Tela inicial com as quatro ferramentas em cartões: log de auditoria, integridade da CT2, conciliador e plano de contas',
          '02-ct2-visao-geral':
            'Visão geral da integridade da CT2 com os indicadores, o resultado dos testes por gravidade e a intervenção manual',
          '03-ct2-documento':
            'Análise da CT2 no tema escuro, com a lista de ocorrências e o documento aberto no painel lateral',
          '04-conciliador':
            'Conciliador: contas do perfil com o esperado pela folha, o saldo contábil, a diferença e a situação sugerida',
          '05-plano-de-contas':
            'Visão geral do plano de contas com os indicadores, as contas por nível e a natureza SPED',
          '06-exportacao': 'Exportação do papel de trabalho da CT2, amarrado por fórmulas, em português ou inglês',
        },
      },
    },
  },
  skills: {
    title: 'Competências contábeis e técnicas',
    lead: 'O que uso no trabalho contábil e no desenvolvimento das minhas ferramentas.',
    groups: {
      accounting: {
        title: 'Contábeis',
        items: [
          'Conciliação contábil',
          'Lançamentos e fechamento',
          'Demonstrações contábeis',
          'IFRS',
          'Controles internos (SOX)',
          'Obrigações acessórias (ECD, ECF, DCTFWeb, MIT e PER/DCOMP)',
        ],
      },
      tools: {
        title: 'Ferramentas',
        items: ['TOTVS Protheus', 'Excel avançado', 'Microsoft Office'],
      },
      dev: {
        title: 'Desenvolvimento',
        items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React Native', 'SQLite', 'Prisma'],
      },
      ai: {
        title: 'Inteligência artificial',
        items: [
          'Engenharia de prompts',
          'Automação de planilhas e relatórios',
          'Desenvolvimento com Claude Code e Codex (OpenAI)',
          'Revisão crítica de resultados gerados por IA',
        ],
      },
    },
  },
  education: {
    title: 'Formação e certificações',
    degreesTitle: 'Formação acadêmica',
    certsTitle: 'Registro e certificações',
    languagesTitle: 'Idiomas',
    inProgress: 'Em andamento',
    degrees: {
      pos: { name: 'Pós-graduação em Contabilidade, Perícia e Auditoria', school: 'Anhanguera', note: '' },
      bach: {
        name: 'Bacharelado em Ciências Contábeis',
        school: 'UENP',
        note: 'TCC: planejamento tributário aplicado à lucratividade de propriedades rurais.',
      },
    },
    certs: {
      crc: { name: 'Registro profissional', org: 'CRC-PR', detail: '084091/O-8' },
      anbima: { name: 'Gestão de Riscos e Performance', org: 'ANBIMA', detail: '' },
      alura: { name: 'Formação Front-End', org: 'Alura', detail: '85 h' },
    },
    languages: [
      { name: 'Português', level: 'Nativo' },
      { name: 'Inglês', level: 'Básico · EF SET A2' },
    ],
  },
  contact: {
    title: 'Vamos conversar',
    lead: 'Tem uma vaga ou um projeto em auditoria, controles internos ou contabilidade? Escreva para mim.',
    email: 'E-mail',
    copy: 'Copiar e-mail',
    copied: 'Copiado',
    copiedAnnounce: 'E-mail copiado para a área de transferência.',
    copyFailed: 'Não foi possível copiar. Selecione o endereço manualmente.',
    location: 'Localização',
    locationValue: 'Cornélio Procópio – PR · disponível para mudança',
  },
}

export type Dict = typeof pt
