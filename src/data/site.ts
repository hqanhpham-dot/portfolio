// All profile content in one place. Edit here to update the site.
// Every fact below comes from the owner's CV or their own answers; do not add unverified claims.

export const profile = {
  name: 'Phạm Hoàng Quỳnh Anh',
  nameAscii: 'Pham Hoang Quynh Anh',
  short: 'Quỳnh Anh',
  role: 'Business Analyst',
  location: 'Hanoi, Vietnam',
  email: 'hq.anhpham@gmail.com',
  phone: '(+84) 945 454 165',
  linkedin: 'https://linkedin.com/in/quynh-anh-pham-945923161',
  cv: '/cv/Pham-Hoang-Quynh-Anh-CV.pdf',
  description:
    'Business Analyst in Hanoi working on payments, finance operations, CRM and AI products. Work at SmartOSC, ATNS InfoTech and PwC Vietnam, with case studies, BA documents and live demos.',
  based: 'Based in Hanoi and open to relocating.',
};

// The few results worth reading first. The times are working estimates, never call them audited.
export const outcomes = [
  {
    text: 'The month-end close at ATNS went from about a week to 2-3 hours, with a person still reviewing every close.',
    note: 'The result of an internal AI platform, the engineers who built it and the finance team. I worked on the close and wrote the platform’s requirements.',
    link: { href: '/work/intelligent-finance-platform/', label: 'How the platform was scoped' },
  },
  {
    text: 'Management reports that took about a day to prepare now take two hours.',
    note: 'I started from the questions managers needed the reports to answer, then rebuilt them in Power BI.',
  },
  {
    text: 'For a bank’s Salesforce rollout, I wrote the BRD, six user stories and the handover document for leads and opportunities.',
    note: 'As an intern at PwC Vietnam. I also supported the retesting of 12 UAT defects.',
  },
] as { text: string; note: string; link?: { href: string; label: string } }[];

export type Job = {
  org: string;
  /** Formal title, as on the CV. Current title first; earlier titles at the same company follow, with their dates. */
  role: string;
  earlier?: string;
  start: string;
  end: string;
  text: string[];
  /** For a job with two distinct sides: each gets its own list. */
  sides?: { title: string; items: string[] }[];
  after?: string;
  link?: { href: string; label: string };
};

export const jobs: Job[] = [
  {
    org: 'SmartOSC',
    role: 'Business Analyst',
    start: 'Oct 2026',
    end: 'Now',
    text: [
      'I work on requirements for a client’s payment SaaS platform, built on Azure. It covers payment monitoring, transaction classification, reconciliation, exception handling and alerts.',
      'I support the client workshops and write the BRD, SRS, user stories, use cases and diagrams, which senior colleagues review. In the workshops I asked what should happen when a payment fails, who should be alerted, and how to handle records that do not match. The exception scenarios in the requirements came out of those questions.',
      'I also gather requirements for an AI conversational agent for a public-sector client, and help the solution architects prepare proposals.',
    ],
    link: { href: '/work/payment-requirements/', label: 'The payment questions, and why I asked them' },
  },
  {
    org: 'ATNS InfoTech',
    role: 'Business Development and Product Owner (contractor), since Oct 2026',
    earlier: 'Junior Financial Controller and Product Owner, Oct 2025 to Sep 2026',
    start: 'Oct 2025',
    end: 'Now',
    text: ['I started in finance and later took on product work for the company’s internal finance platform.'],
    sides: [
      {
        title: 'Finance work',
        items: [
          'Worked on the month-end close, budgets, forecasts and a six-month cash plan.',
          'Rebuilt the monthly management reports in Power BI.',
          'Wrote finance SOPs after an audit, and supported ERP requirements and sign-off with Finance, Operations, PMO and Technology.',
        ],
      },
      {
        title: 'Product work',
        items: [
          'Wrote PRDs and user stories from what slowed the finance team down, and worked on the roadmap with engineering.',
          'The platform has seven AI agents, for work such as invoice capture, bank reconciliation, expense checks and management reporting. Engineering built them.',
          'Worked on requirements for a Zoho integration, and supported testing.',
        ],
      },
    ],
    after: 'As a contractor I now support business development: client discovery, outreach and pitching for two leads in Qatar.',
    link: { href: '/work/intelligent-finance-platform/', label: 'Case study: the finance platform' },
  },
  {
    org: 'PwC Vietnam',
    role: 'Salesforce Consulting Intern',
    start: 'Aug 2026',
    end: 'Oct 2026',
    text: [
      'A banking client was rolling out Salesforce. I worked on Lead and Opportunity Management, the part that follows a potential customer from first contact to a closed deal.',
      'I wrote the BRD, six user stories and the handover document, and supported the retesting of 12 UAT defects with the development, QA, architecture and DevOps teams. I also helped the PMO with coordination and tracking. This was requirements and testing work; I did not configure or develop Salesforce.',
    ],
  },
];

export const earlierJobs = [
  {
    org: 'AVT Consulting and Technology',
    role: 'Project Management Intern',
    when: 'Jul to Oct 2025',
    text: 'An AI avatar and virtual human product for livestream hosting. I wrote and updated the PRD, BRD and SRS, hosted daily stand-ups, took part in three of the five sprints, and helped with two product demos at Startup Showcase Expo 2025 x VINASA.',
  },
  {
    org: 'Tbrain.AI',
    role: 'AI Quality Assurance Analyst Intern, part-time',
    when: 'Jun 2025 to Feb 2026',
    text: 'I checked AI model outputs against functional requirements and flagged mislabelled or inconsistent samples. I also supported UAT and data validation, and helped write the annotation specifications.',
  },
  {
    org: 'Fotoground Vietnam',
    role: 'Sales and Marketing Associate, part-time',
    when: 'Jul 2024 to Feb 2025',
    text: 'Direct sales, newsletters and paid ads for a real estate photo editing service.',
  },
];

export const skills = [
  { name: 'Requirements', items: 'BRD, SRS, PRD, user stories, use cases, UML and process diagrams, UAT support' },
  { name: 'Data', items: 'SQL, Power BI, Excel, Python (pandas), R' },
  { name: 'Tools', items: 'Jira, Miro, draw.io, Figma' },
  { name: 'Languages', items: 'Vietnamese (native), English (IELTS 7.0)' },
];

export const education = {
  title: 'Bachelor of International Economics',
  where: 'Foreign Trade University, Hanoi',
  when: 'Sep 2023 - Dec 2026 (expected)',
  note: 'GPA 3.66 / 4.0',
};

export const certificates = [
  'DataCamp SQL Associate and Python Developer Associate, 2026',
  'Business Analysis Foundation, Hai Lua, 2025',
  'Product Management Essentials, Coursera, 2024',
];

export type Status = { label: string; tone: 'shipped' | 'demo' | 'proto' };

// Additional projects on the home page, most relevant first. The three main projects are written directly in index.astro,
// because each one is told and laid out in its own way.
export const moreWork = [
  { title: 'Reset readiness', note: 'SQL analysis on synthetic data, 2026', text: 'Floaty’s question from the lender’s side. Ten SQL queries on 40,000 synthetic home loans show who may struggle when promotional rates end, and whether an early warning is worth sending. On these assumptions, a warning alone is not.', href: '/work/reset-readiness/' },
  { title: 'Home Credit Vietnam product case', note: 'Team project for H4TF, 2026', text: 'We read a customer complaint about digital lending as a sign that customers did not feel sure enough to decide. Our workflow sets out what the customer, the system, AI and a human adviser each do. I led the team, and we reached the semi-final.' },
  { title: 'Retail fulfilment analysis', note: 'Independent project on synthetic data', text: 'Traced a fulfilment problem to one warehouse in about 6,000 orders, using Python, SQL and Excel.' },
] as { title: string; note: string; text: string; href?: string }[];

export const sideWork = [
  { title: 'Vietnam’s pharmaceutical imports', text: 'Graduation thesis in progress: what drives the imports, studied with a gravity model in R.' },
  { title: 'Economic uncertainty and food security in Vietnam', text: 'Student research with time-series models, 2026. Consolation prize at the university’s research competition.' },
  { title: '9 to 5: Office Survival', text: 'A playable browser game about a first day at work, with 12 endings.', href: '/work/office-survival/' },
  { title: 'Shotlist', text: 'A one-day prototype that turns a product brief into video ad concepts.', href: '/work/shotlist/' },
] as { title: string; text: string; href?: string }[];

// Each BA skill with the evidence for it, shown on the BA documentation page.
export const competencies = [
  { skill: 'Requirements discovery', work: 'Client workshops on payment rules at SmartOSC; the finance team’s problems at ATNS', site: 'The payment questions; Kip’s problem framing', href: '/work/payment-requirements/#questions' },
  { skill: 'BRD, SRS, PRD', work: 'BRD and SRS at SmartOSC; BRD at PwC; PRDs at ATNS; all three at AVT', site: 'BRD excerpt for Kip', href: '/ba-documentation/#brd' },
  { skill: 'User stories', work: 'SmartOSC, ATNS, and 6 stories at PwC', site: 'Five stories with acceptance criteria', href: '/ba-documentation/#stories' },
  { skill: 'Process and system diagrams', work: 'Use case, sequence and swimlane activity diagrams at SmartOSC', site: 'Kip’s reporting process across four parties', href: '/work/kip/#process' },
  { skill: 'Stakeholder work', work: 'Clients at SmartOSC; Finance, Operations, PMO and Technology teams at ATNS', site: 'Kip’s stakeholder map', href: '/work/kip/#stakeholders' },
  { skill: 'UAT support', work: 'Retesting of 12 UAT defects at PwC; testing support at ATNS', site: 'Traceability matrix', href: '/ba-documentation/#traceability' },
  { skill: 'Prioritisation', work: 'Roadmap and feature priorities with engineering at ATNS', site: 'Review findings ranked P0 to P2 in Kip', href: '/work/kip/#reviews' },
  { skill: 'Data analysis', work: 'Power BI and Excel reporting at ATNS', site: 'Reset readiness in SQL', href: '/work/reset-readiness/' },
];

// How I work: one method, each step backed by something on this site.
export const method = [
  { title: 'Read the rules first', text: 'The banking association’s process says a scam report goes through the victim’s own bank. Reading it changed who Kip is for.', proof: { label: 'Kip: the problem', href: '/work/kip/#problem' } },
  { title: 'Ask about the exceptions early', text: 'On the payment platform, I asked the client how failed and mismatched payments should be handled. The answers shaped the exception scenarios I wrote.', proof: { label: 'The payment questions', href: '/work/payment-requirements/#questions' } },
  { title: 'Keep the scope small', text: 'Floaty has no account, no bank connection and no lending features. That kept privacy, cost and regulation simple.', proof: { label: 'Floaty: scope', href: '/work/floaty/#scope' } },
  { title: 'Review the first version', text: 'I go through the first version as a user would, list what goes wrong and fix the worst first. In Kip, this caught a KPI that counted the wrong cases.', proof: { label: 'Kip: reviews', href: '/work/kip/#reviews' } },
];
