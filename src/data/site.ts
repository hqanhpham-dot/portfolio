// All profile content in one place. Edit here to update the site.
// Every fact below comes from the owner's CV or their own answers; do not add unverified claims.

export const profile = {
  name: 'Phạm Hoàng Quỳnh Anh',
  nameAscii: 'Pham Hoang Quynh Anh',
  short: 'Quỳnh Anh',
  role: 'Business Analyst and Product Analyst',
  location: 'Hanoi, Vietnam',
  email: 'hq.anhpham@gmail.com',
  phone: '(+84) 945 454 165',
  linkedin: 'https://linkedin.com/in/quynh-anh-pham-945923161',
  cv: '/cv/Pham-Hoang-Quynh-Anh-CV.pdf',
  description:
    'Business analyst in Hanoi with product experience in payment SaaS, Salesforce CRM, finance operations and AI products. Case studies, BA documents and live demos.',
  based: 'Based in Hanoi and open to relocating.',
};

export type Job = {
  org: string;
  context: string;
  /** Formal title, as on the CV. Describe product work in the bullets, not here. Current or main title first. Earlier titles at the same company follow, with their dates. */
  role: string;
  earlier?: string;
  start: string;
  end: string;
  summary: string;
  /** Always visible on the home page for featured roles. */
  key: string[];
  /** Behind "More about this role". */
  more?: string[];
  tools?: string;
  featured?: boolean;
  link?: { href: string; label: string };
};

export const jobs: Job[] = [
  {
    org: 'SmartOSC',
    context: 'IT outsourcing and digital commerce consultancy',
    role: 'Business Analyst',
    start: 'Oct 2026',
    end: 'Now',
    summary: 'Requirements for a payment SaaS platform and an AI conversational agent, plus presales documents.',
    key: [
      'Payment SaaS on Azure: a platform to classify money coming in and going out, flag transactions that need attention, send alerts and support reconciliation. I support the client discovery workshops.',
      'Asked the client how to tell pending, completed and failed payments apart, who should be alerted, and what to do when records do not match. Used their answers on failed payments to write the exception scenarios.',
      'Write the BRD, SRS, user stories and use cases, and draw the use case, sequence and swimlane diagrams. Senior colleagues review them.',
      'Public sector: gather requirements for an AI conversational agent for a local government client, and prepare presales documents for a council proposal with the solution architects.',
    ],
    tools: 'Miro, draw.io, Google Slides',
    featured: true,
    link: { href: '/work/payment-requirements/', label: 'How I clarified the payment rules' },
  },
  {
    org: 'ATNS InfoTech',
    context: 'Technology services company, remote',
    role: 'Business Development and Product Owner (contractor), since Oct 2026',
    earlier: 'Junior Financial Controller and Product Owner, Oct 2025 to Sep 2026',
    start: 'Oct 2025',
    end: 'Now',
    summary: 'Finance work and product work on the same internal AI finance platform, then business development.',
    key: [
      'Product work: turned what slowed the finance team down into PRDs, user stories and a roadmap for an internal platform. Its 7 AI agents cover the finance back office, from invoices, bank reconciliation and expense checks to collections and management reports. Engineering built it.',
      'Finance work: did the month-end close with the team as a junior controller. With the platform and the engineering team, helped cut the close from about a week to 2-3 hours. A person still reviews every close.',
      'Worked out which questions the monthly management reports had to answer, then rebuilt them in Power BI. Preparation went from about a day to 2 hours.',
    ],
    more: [
      'Worked on requirements for a Zoho integration, and supported ERP requirements and sign-off with the Finance, Operations, PMO and Technology teams.',
      'As a junior controller: budgets, forecasts, a six-month cash plan, plan-versus-actual analysis, and finance SOPs written after an audit.',
      'In business development: client discovery, outreach and pitching support for 2 leads in Qatar.',
    ],
    tools: 'Jira, Power BI, Excel',
    featured: true,
    link: { href: '/work/intelligent-finance-platform/', label: 'Read the platform case study' },
  },
  {
    org: 'PwC Vietnam',
    context: 'Salesforce CRM rollout for a banking client',
    role: 'Salesforce Consulting Intern',
    start: 'Aug 2026',
    end: 'Oct 2026',
    summary: 'Requirements, UAT and PMO support on a bank’s Salesforce rollout.',
    key: [
      'Wrote the BRD, 6 user stories and the handover document for Opportunity and Lead Management, the part of Salesforce that follows a potential customer from first contact to a closed deal.',
      'Supported the retesting of 12 UAT defects with the development, QA, architecture and DevOps teams.',
      'Supported the PMO with coordination and project tracking.',
    ],
    tools: 'Salesforce, on the requirements and testing side. I did not configure or develop it',
    featured: true,
  },
  {
    org: 'AVT Consulting and Technology',
    context: 'AI avatar and virtual human platform for livestream hosting',
    role: 'Project Management Intern',
    start: 'Jul 2025',
    end: 'Oct 2025',
    summary: 'Requirement documents and daily stand-ups for an AI product.',
    key: [
      'Wrote and updated PRD, BRD and SRS documents with functional and non-functional requirements.',
      'Hosted daily stand-ups and took part in 3 of the project’s 5 sprints, working with the business, technology and design teams.',
      'Helped with 2 product demos at Startup Showcase Expo 2025 x VINASA, for more than 60 people.',
    ],
    tools: 'Jira, Scrum',
  },
  {
    org: 'Tbrain.AI',
    context: 'AI training data, part-time and remote',
    role: 'AI Quality Assurance Analyst Intern',
    start: 'Jun 2025',
    end: 'Feb 2026',
    summary: 'Quality checks on AI training data and model outputs.',
    key: [
      'Checked model outputs against functional requirements, and flagged samples that were mislabelled or inconsistent so they could be used in retraining.',
      'Supported UAT and data validation, and helped write the annotation specifications and data-mapping documents.',
    ],
  },
  {
    org: 'Fotoground Vietnam',
    context: 'Real estate photo editing, part-time',
    role: 'Sales and Marketing Associate',
    start: 'Jul 2024',
    end: 'Feb 2025',
    summary: 'Sales and social media for a photo editing service.',
    key: [
      'Worked on direct sales, newsletters and paid ads. The company’s Instagram grew from just over 600 to more than 1,000 followers in that time.',
    ],
  },
];

export const skills = [
  {
    name: 'Business analysis',
    items: 'Requirements discovery, BRD, SRS, user stories, use cases, UML diagrams, process flows, UAT support',
    where: 'SmartOSC, PwC, ATNS, AVT',
  },
  {
    name: 'Product',
    items: 'PRDs, roadmap, prioritisation, deciding scope, testing support',
    where: 'ATNS platform, Kip, Floaty',
  },
  {
    name: 'Data',
    items: 'SQL, Power BI, Excel, Python (pandas), R',
    where: 'ATNS reporting, Reset readiness, thesis',
  },
  {
    name: 'Domain',
    items: 'Payment SaaS and reconciliation, finance operations and month-end close, budgeting and forecasting, CRM sales pipeline, AI agents and AI output quality',
    where: 'SmartOSC, ATNS, PwC, Tbrain.AI',
  },
  {
    name: 'Tools',
    items: 'Jira, Miro, draw.io, Figma, Google Slides',
    where: 'SmartOSC, ATNS, AVT and personal projects',
  },
];

export const education = [
  {
    title: 'Bachelor of International Economics',
    where: 'Foreign Trade University, Hanoi',
    when: 'Sep 2023 - Dec 2026 (expected)',
    note: 'GPA 3.66 / 4.0. IELTS 7.0.',
  },
];

export const awards = [
  { title: 'Semi-finalist, H4TF Product Management Season 3', note: 'Home Credit Vietnam × AIESEC, team leader, 2026' },
  { title: 'DataCamp SQL Associate and Python Developer Associate', note: '2026' },
  { title: 'Business Analysis Foundation, Hai Lua', note: '2025' },
  { title: 'Product Management Essentials, Coursera', note: '2024' },
  { title: 'Consolation Prize, FTU Student Scientific Research', note: 'Economic uncertainty and food security in Vietnam, 2026' },
  { title: 'Youth Union Secretary, FTU', note: 'Coordinating a class group of 28 students, since 2023' },
];

export type Status = { label: string; tone: 'shipped' | 'demo' | 'proto' };

export type Work = {
  slug: string;
  title: string;
  kind: string;
  status: Status;
  when: string;
  problem: string;
  myPart: string;
  decision: string;
  evidence: string;
  live?: { href: string; label: string };
  code?: string;
  shots?: { desktop?: string; phone?: string; alt: string };
};

// Order = order on the home page. The work product comes first: it is the only one in real use.
export const work: Work[] = [
  {
    slug: 'intelligent-finance-platform',
    title: 'Intelligent Finance Platform',
    kind: 'Internal company product at ATNS InfoTech',
    status: { label: 'In use internally', tone: 'shipped' },
    when: 'October 2025 to September 2026',
    problem: 'Closing the month took about a week of typing and checking, so managers read last month’s numbers late.',
    myPart: 'I wrote the PRDs and user stories and worked on the roadmap, while using the platform myself as a junior controller. Engineering built it.',
    decision: 'Keep a person reviewing every close, because the AI can still get an item wrong and the error would end up in the P&L.',
    evidence: 'The close now takes 2-3 hours of work, review included. This is an estimate, not a time study.',
  },
  {
    slug: 'kip',
    title: 'Kip',
    kind: 'Personal project',
    status: { label: 'Working demo, simulated banks', tone: 'demo' },
    when: 'December 2026',
    problem: 'People who have just sent money to a scammer often report late or leave details out, and then hear nothing from their bank.',
    myPart: 'Research, business rules, scope, user flow and testing as a user. The code was written with AI coding tools.',
    decision: 'Design for the victim’s own bank. My first idea was built around an e-wallet, until I read the banking association’s rules.',
    evidence: 'A demo where a customer and bank staff work on the same case, with public code and tests. No real users yet, so interviews are the next step.',
    live: { href: 'https://kip-navy.vercel.app', label: 'Open the live demo' },
    code: 'https://github.com/hqanhpham-dot/kip',
    shots: { desktop: '/img/kip-queue.webp', phone: '/img/kip-case.webp', alt: 'Kip: the bank console’s case queue, with the customer’s case timeline on a phone' },
  },
  {
    slug: 'floaty',
    title: 'Floaty',
    kind: 'Personal project',
    status: { label: 'Public working app, no tracked users yet', tone: 'demo' },
    when: 'December 2026',
    problem: 'Borrowers find it hard to work out what they will pay each month once a promotional loan rate ends.',
    myPart: 'Requirements, scope, user flow, the limits on AI and testing as a user. The code was written with AI coding tools.',
    decision: 'AI only reads the contract. The user confirms every field, and ordinary code does the loan maths.',
    evidence: 'A public app, with 6 loan cases checked against a separate calculation. Not yet tested with borrowers.',
    live: { href: 'https://floaty-ibow.vercel.app/#/mau', label: 'Open it with sample data' },
    code: 'https://github.com/hqanhpham-dot/floaty',
    shots: { phone: '/img/fl-loan.webp', alt: 'Floaty on a phone: a sample home loan showing the payment after the promo period ends' },
  },
];

export const moreWork = [
  { title: 'Reset readiness', note: 'SQL analysis on synthetic data, 2026', text: 'The lender’s side of Floaty: 10 SQL queries on 40,000 synthetic home loans to find who may struggle when promo rates end, and whether an early warning is worth sending.', href: '/work/reset-readiness/' },
  { title: 'Home Credit Vietnam product case', note: 'H4TF, team leader, semi-finalist, 2026', text: 'Our team started from a customer complaint about digital lending. We treated it as a problem of customers not feeling sure enough to decide, and designed a workflow that shows what the customer, the system, AI and a human adviser each do, with a five-phase rollout.' },
  { title: 'Vietnam’s pharmaceutical imports', note: 'Graduation thesis in progress, FTU', text: 'What drives Vietnam’s pharmaceutical imports, studied with a gravity model in R. Not defended yet.' },
  { title: 'Economic uncertainty and food security in Vietnam', note: 'Student research, consolation prize, 2026', text: 'A time-series study with ARDL models.' },
  { title: 'Retail fulfilment analysis', note: 'Independent project, synthetic data', text: 'Traced a fulfilment problem to warehouse level in about 6,000 synthetic orders, using Python, SQL and Excel.' },
] as { title: string; note: string; text: string; href?: string }[];

// Side projects, listed last: they show curiosity, not BA experience.
export const sideProjects: typeof moreWork = [
  { title: '9 to 5: Office Survival', note: 'Playable browser game, side project, 2026', text: 'A comedy game about a first day at work, with inbox, invoice, reconciliation and presentation mini-games and 12 endings.', href: '/work/office-survival/' },
  { title: 'Shotlist', note: 'Prototype, not hosted, 2026', text: 'Turns a product brief into three video ad concepts, nine hooks to test and checked prompts for video models.', href: '/work/shotlist/' },
];

// Documents shown on the home page. All of them come from Kip, a personal project, so nothing here is a client document.
export const samples = [
  { type: 'BRD excerpt', title: 'Business need, scope and measures', what: 'Agrees why the product exists, what is left out, and what is still a guess.', href: '/ba-documentation/#brd' },
  { type: 'User stories', title: 'Five stories with acceptance criteria', what: 'Tells a team what to build and how to check it, including when the user has no answer.', href: '/ba-documentation/#stories' },
  { type: 'Use case and flow', title: 'Asking a customer for missing details', what: 'Shows who does what, and what happens when things do not go to plan.', href: '/ba-documentation/#use-case' },
  { type: 'Traceability', title: 'From requirement to rule to test', what: 'Shows that each of ten requirements has a rule and a test behind it.', href: '/ba-documentation/#traceability' },
];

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
