export const PROJECT_FILTERS = ['All', 'Thesis', 'Web', 'Hackathon'];

export const PROJECTS = [
  {
    id: 'automated-payroll-system-urs',
    number: '01',
    title: 'Automated Payroll System for the University of Rizal System',
    categoryLabel: 'Thesis Project',
    filterCategory: 'Thesis',
    shortDescription:
      'Centralized payroll system integrating HR, Accounting, employee attendance, and biometric time recording.',
    overview:
      'An academic thesis platform built for the University of Rizal System to centralize payroll processing across HR, Accounting, employee attendance tracking, and biometric time recording.',
    problemPurpose:
      'Manual attendance reconciliation and disconnected HR-to-Accounting records create bottlenecks during payroll cycles. This system connects biometric time logs directly with employee records and payroll computation in one unified database.',
    keyFeatures: [
      'Biometric time-recording device integration for employee attendance logs',
      'Unified HR employee profile and attendance record management',
      'Accounting payroll calculation and deduction workflow support',
      'Centralized PostgreSQL relational storage for payroll history and auditability',
    ],
    technologies: ['React.js', 'PostgreSQL', 'Biometric Device'],
    statusLabel:
      'Academic / Thesis Project • Local Development Build (Source code & live link unavailable)',
    githubUrl: null,
    contribution: null,
    imageSrc: '/Accounting%20Dashboard.png',
  },
  {
    id: 'ursachat',
    number: '02',
    title: 'URSAChat — University Random Chat Platform',
    categoryLabel: 'Web Development Project',
    filterCategory: 'Web',
    shortDescription:
      'Online random chat platform for University of Rizal System students with real-time communication and user-matching.',
    overview:
      'A web-based real-time random chat platform built for University of Rizal System students, featuring instant peer matching and live text communication.',
    problemPurpose:
      'Students needed a lightweight, campus-oriented communication space to meet peers and exchange messages instantly without complex onboarding.',
    keyFeatures: [
      'Automated student user-matching queue for pairing active participants',
      'Real-time bidirectional messaging powered by Firebase',
      'Node.js backend coordination for matching state and chat sessions',
      'Clean web chat interface built for fast desktop and mobile sessions',
    ],
    technologies: ['Node.js', 'Firebase'],
    statusLabel:
      'Student Web Project • Archived Build (Source code & live link unavailable)',
    githubUrl: null,
    contribution: null,
    imageSrc: '/ursachat.jpg',
  },
  {
    id: 'dc-fiber-network-management',
    number: '03',
    title: 'DC Fiber Network Management System',
    categoryLabel: 'Web Development Project',
    filterCategory: 'Web',
    shortDescription:
      'ISP management system for customer accounts, subscriptions, billing, payments, and internet service records.',
    overview:
      'An operations management web system tailored for a local fiber internet service provider to manage subscriber accounts, plans, billing cycles, payments, and service records.',
    problemPurpose:
      'Tracking fiber subscribers, monthly plans, and payment statuses manually increases record mismatches. The platform consolidates customer accounts, billing, and service logs into one structured web portal.',
    keyFeatures: [
      'Customer account registration and fiber subscription plan tracking',
      'Monthly billing generation and payment record management',
      'Internet service status tracking and subscriber history logs',
      'Structured MySQL relational database powered by PHP and HTML views',
    ],
    technologies: ['PHP', 'HTML', 'MySQL'],
    statusLabel:
      'Web Development Project • Local Build (Source code & live link unavailable)',
    githubUrl: null,
    contribution: null,
    imageSrc: '/dcfiber.jpeg',
  },
  {
    id: 'ambagpay',
    number: '04',
    title: 'AmbagPay',
    categoryLabel: 'Hackathon Project • BCC 2026 × Binance Academy Hackathon, Team Kiro',
    filterCategory: 'Hackathon',
    shortDescription:
      'Blockchain-based student contribution management platform with AI-assisted expense verification and public transaction ledger.',
    overview:
      'A blockchain-based student contribution management platform created for the BCC 2026 × Binance Academy Hackathon (Team Kiro), combining smart contract budget enforcement with AI-assisted expense verification and a public transaction ledger.',
    problemPurpose:
      'Student organizations often struggle with opaque fund tracking, manual receipt validation, and delayed expense approvals. AmbagPay brings verifiable on-chain accountability, automated receipt checks, and transparent public ledgers to student contributions.',
    keyFeatures: [
      'AI-assisted expense verification using Gemini AI',
      'Duplicate receipt checking to prevent redundant claims',
      'Smart contract-enforced budget controls on BNB Smart Chain',
      'Multi-level approval workflows for transparent fund disbursement',
      'Google login & embedded wallet for frictionless student onboarding',
      'Publicly accessible transaction ledger for real-time auditability',
    ],
    technologies: [
      'React.js',
      'TypeScript',
      'Solidity',
      'Gemini AI',
      'BNB Smart Chain',
    ],
    contribution: 'Sole developer of the project.',
    statusLabel:
      'Hackathon Project • BCC 2026 × Binance Academy Hackathon (Team Kiro) • Public GitHub Repository Available',
    githubUrl: 'https://github.com/jvfaigao/AmbagPay',
    imageSrc: '/ambagpay.png',
  },
];
