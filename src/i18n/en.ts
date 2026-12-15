import type { Dict } from './pt'

export const en: Dict = {
  htmlLang: 'en',
  meta: {
    title: 'Carlos Danyell da Silva · Accountant | CRC-PR',
    description:
      'Portfolio of Carlos Danyell da Silva, a certified accountant (CRC-PR) focused on audit and internal controls, with a background in web and mobile development.',
  },
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  present: 'present',
  a11y: {
    skip: 'Skip to content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    switchLang: 'Mudar para português',
    newTab: '(opens in a new tab)',
    backToTop: 'Back to top',
    home: 'Carlos Danyell, home',
  },
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    education: 'Education',
    contact: 'Contact',
  },
  hero: {
    portfolio: 'Professional portfolio',
    disciplines: ['Accounting.', 'Controls.', 'Automation.'],
    role: 'Accountant | CRC-PR',
    name: 'Carlos Danyell da Silva',
    tagline: 'Accounting, internal controls and automation of accounting processes.',
    ctaProjects: 'View projects',
    ctaResume: 'Download CV',
    record: {
      title: 'Record',
      rows: [
        ['License', 'CRC-PR 084091/O-8'],
        ['Role', 'Accounting assistant'],
        ['Goal', 'Accounting, audit and internal controls'],
        ['Education', 'Postgraduate in Accounting, Forensic Accounting and Auditing'],
        ['Based in', 'Cornélio Procópio, Brazil · open to relocation'],
      ],
    },
    scroll: 'Scroll to the About section',
  },
  about: {
    title: 'Accounting rigor, with the technical background to build my own tools.',
    paragraphs: [
      'I am a certified accountant (CRC-PR) working as an accounting assistant at a large manufacturer with a U.S. controllership. My day-to-day work covers account reconciliations, the month-end close, federal tax compliance filings and preparing evidence for internal control testing (SOX).',
      'I started in the public sector, at the City of Nova Santa Bárbara, where I went from intern to head of the Taxation Division. I hold a postgraduate specialization in Accounting, Forensic Accounting and Auditing, aiming to work in accounting, audit and internal controls.',
      'Alongside accounting, I build web and mobile applications. That technical background helps me understand how accounting data is produced and transformed, and lets me build tools that make reviews faster and easier to trace.',
    ],
    stats: {
      years: 'years in accounting and public administration',
      projects: 'personal projects',
      certs: 'certifications',
    },
    portraitAlt: 'Photo of Carlos Danyell da Silva',
    monogramLabel: 'CD monogram',
  },
  experience: {
    title: 'Career path',
    lead: 'From public administration to industrial accounting, with a growing focus on internal controls.',
    jobs: {
      comtrafo: {
        company: 'Comtrafo Indústria de Transformadores Elétricos S.A.',
        sector: 'Manufacturing · U.S. controllership',
        roles: [
          {
            title: 'Accounting Assistant',
            bullets: [
              'Account reconciliations for payroll and related accruals, revenue cut-off, federal taxes and accounts receivable (allowance for doubtful accounts)',
              'Support for external audit and parent company requests (SOX / Key Report Testing)',
              'Monthly close, reclassifications and management reports',
            ],
          },
        ],
      },
      eletrotrafo: {
        company: 'Eletrotrafo Produtos Elétricos Ltda.',
        sector: 'Manufacturing',
        roles: [
          { title: 'Accounting Assistant', bullets: [] },
          { title: 'Accounting Clerk', bullets: [] },
        ],
        bullets: [
          'Reconciliations, month-end close, management reports and ECD/ECF filings',
          'Lease accounting (IFRS 16), prepaid expenses and financial instruments (loans and swaps)',
        ],
      },
      prefeitura: {
        company: 'City of Nova Santa Bárbara (Prefeitura Municipal)',
        sector: 'Public sector',
        roles: [
          { title: 'Head of the Taxation Division', bullets: [] },
          { title: 'Intern', bullets: [] },
        ],
      },
      cw: {
        company: 'CW Distribuidora de Bebidas',
        sector: 'Distribution',
        roles: [{ title: 'Customer Service', bullets: [] }],
      },
    },
  },
  projects: {
    title: 'Selected projects',
    lead: 'Applications I built from scratch, from a personal finance app to tools designed for accounting work.',
    details: 'View details',
    detailsOf: 'View project details',
    live: 'Visit site',
    play: 'Play',
    code: 'Code',
    download: 'Download APK',
    apkNote:
      'For Android. During installation, the phone asks for permission to install apps from outside the Play Store.',
    close: 'Close',
    highlights: 'Highlights',
    stack: 'Tech stack',
    gallery: 'Gallery',
    prev: 'Previous image',
    next: 'Next image',
    showImage: 'Show image',
    screens: 'Screens',
    pauseScreens: 'Pause screen rotation',
    playScreens: 'Resume screen rotation',
    fictional: 'Screenshots use fictional data.',
    items: {
      devfinance: {
        name: 'DevFinance',
        kind: 'Mobile app',
        summary:
          'Personal finance app for recording income and expenses, managing cards, setting budgets with spending analysis, projecting balances and tracking a financial health indicator.',
        highlights: [
          'Income and expenses by category, including installment purchases',
          'Credit, debit and benefit cards, with spending per card',
          'Monthly budgets per category, with limit alerts',
          'Projected balance based on future entries',
          'Financial health indicators: savings rate, budget adherence, committed income and covered commitments',
          'Custom Node.js API with Express, Prisma and SQLite',
        ],
        shots: {
          '01-inicio': 'Home screen with current balance, monthly income and expenses, and latest transactions',
          '02-planejamento': 'Planning screen with budgets per category and usage bars',
          '03-cartoes': 'Cards screen with monthly spending and purchases on the selected card',
          '04-saude-financeira': 'Four financial health indicators for the selected period',
          '05-projecao': 'Balance projection up to the selected date, with commitments in the period',
          '06-resumo': 'Monthly summary with a chart of income, expenses and balance',
        },
      },
      devcount: {
        name: 'devcount',
        kind: 'Landing page',
        summary: 'A landing page built from scratch to practice HTML, CSS and JavaScript.',
        highlights: [
          'Sections for services, how it works, testimonials, FAQ and contact',
          'Responsive layout, from phone to desktop',
          'Published on GitHub Pages',
        ],
        shots: {
          '01-inicio': 'Top of the landing page with the main headline, service highlights and illustration',
          '02-servicos': 'Services section with cards listing what each one includes',
          '03-como-funciona': 'Section explaining how the service works, in three steps',
          '04-contato': 'Contact form and service channels',
          '05-mobile': 'Mobile version of the top of the page',
        },
      },
      auditanalyzer: {
        name: 'AuditAnalyzer',
        kind: 'Web platform · Audit',
        summary:
          'An accounting analysis platform for TOTVS Protheus that runs entirely in the browser. Four tools (CFGR700 audit log, CT2 integrity, payroll reconciler and chart of accounts) read the system extractions and produce Excel workpapers for internal audit and SOX.',
        highlights: [
          'Audit log (CFGR700): deleted, changed and posted entries and unbalanced documents, by period and by origin, with segregation of duties and justifications',
          'CT2 integrity: debits and credits per document, batch and day, consistency tests, checks against the chart of accounts and Findings with the reason for each occurrence; reads .xlsx or the Protheus XML',
          'Reconciler: matches the payroll (GPER040) against the general ledger (CTBR400), account by account, and explains each difference; reads TXT, XML or PDF',
          'Chart of accounts: validates the CT1 and CVD tables (hierarchy and link to the ECD reference chart) and produces the spreadsheet with the hierarchy grouped by level',
          'Workpapers tied out by formulas, in Portuguese or English; files of up to about 1 million rows streamed in a Web Worker',
          'No data leaves the machine: no server and no network calls, with SHA-256 of the files, checks that block the export and synthetic and end-to-end tests in CI',
        ],
        shots: {
          '01-inicio':
            'Start screen with the four tools as cards: audit log, CT2 integrity, reconciler and chart of accounts',
          '02-ct2-visao-geral':
            'CT2 integrity overview with the key figures, the test results by severity and the manual intervention',
          '03-ct2-documento':
            'CT2 analysis in the dark theme, with the list of occurrences and the document open in the side panel',
          '04-conciliador':
            'Reconciler: profile accounts with the amount expected from the payroll, the ledger balance, the difference and the suggested status',
          '05-plano-de-contas':
            'Chart of accounts overview with the key figures, the accounts by level and the SPED nature',
          '06-exportacao': 'Export of the CT2 workpaper tied out by formulas, in Portuguese or English',
        },
      },
    },
  },
  skills: {
    title: 'Accounting and technical skills',
    lead: 'What I use in accounting work and in building my own tools.',
    groups: {
      accounting: {
        title: 'Accounting',
        items: [
          'Account reconciliation',
          'Journal entries and closing',
          'Financial statements',
          'IFRS',
          'Internal controls (SOX)',
          'Tax compliance filings (ECD, ECF, DCTFWeb, MIT and PER/DCOMP)',
        ],
      },
      tools: {
        title: 'Tools',
        items: ['TOTVS Protheus', 'Advanced Excel', 'Microsoft Office'],
      },
      dev: {
        title: 'Development',
        items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React Native', 'SQLite', 'Prisma'],
      },
      ai: {
        title: 'Artificial intelligence',
        items: [
          'Prompt engineering',
          'Spreadsheet and report automation',
          'Development with Claude Code and Codex (OpenAI)',
          'Critical review of AI-generated output',
        ],
      },
    },
  },
  education: {
    title: 'Education and certifications',
    degreesTitle: 'Academic background',
    certsTitle: 'License and certifications',
    languagesTitle: 'Languages',
    inProgress: 'In progress',
    degrees: {
      pos: {
        name: 'Postgraduate specialization in Accounting, Forensic Accounting and Auditing',
        school: 'Anhanguera',
        note: '',
      },
      bach: {
        name: 'Bachelor’s degree in Accounting',
        school: 'UENP',
        note: 'Thesis: tax planning applied to the profitability of rural properties.',
      },
    },
    certs: {
      crc: { name: 'Professional license', org: 'CRC-PR', detail: '084091/O-8' },
      anbima: { name: 'Risk and Performance Management', org: 'ANBIMA', detail: '' },
      alura: { name: 'Front-End Development Track', org: 'Alura', detail: '85 h' },
    },
    languages: [
      { name: 'Portuguese', level: 'Native' },
      { name: 'English', level: 'Basic · EF SET A2' },
    ],
  },
  contact: {
    title: 'Let’s talk',
    lead: 'Have an opening or a project in audit, internal controls or accounting? Get in touch.',
    email: 'Email',
    copy: 'Copy email',
    copied: 'Copied',
    copiedAnnounce: 'Email address copied to the clipboard.',
    copyFailed: 'Could not copy. Please select the address manually.',
    location: 'Location',
    locationValue: 'Cornélio Procópio, Paraná, Brazil · open to relocation',
  },
}
