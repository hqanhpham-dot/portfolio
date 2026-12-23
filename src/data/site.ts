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
    'Business analyst in Hanoi: payment platform requirements at SmartOSC, product ownership of an AI finance platform. Case studies, BA documents and live demos.',
  availability: 'Available from February 2027. Based in Hanoi, open to relocating.',
};

export type Job = {
  org: string;
  context: string;
  /** Current or main title first. Earlier titles at the same company follow, with their dates. */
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
    context: 'Digital commerce and technology consultancy',
    role: 'Business Analyst',
    start: 'Oct 2026',
    end: 'Now',
    summary: 'Requirements for a client’s payment platform and an AI conversational agent, plus presales documents.',
    key: [
      'Support client discovery workshops for an Azure-based payment platform, clarifying the business rules for payment-in and payment-out flows, transaction statuses, failed payments, alerts and reconciliation.',
      'Write the BRD, SRS, user stories, use cases and process flows for the flows in scope, reviewed by senior colleagues.',
      'Draw use case, sequence and swimlane activity diagrams that show business processes and system interactions to business and technical readers.',
      'Also gather requirements for an AI conversational agent for a local government client, and prepare presales documents for a council proposal with the solution architecture team.',
    ],
    more: [
      'Communicate directly with clients, and help the project team understand the requirements through written documentation.',
    ],
    tools: 'BRD, SRS, user stories, use cases, UML diagrams, Miro, draw.io, Google Slides',
    featured: true,
    link: { href: '/work/payment-requirements/', label: 'How I clarified the payment rules' },
  },
  {
    org: 'ATNS InfoTech',
    context: 'Technology services company, remote',
    role: 'Business Development and Product Owner, contractor',
    earlier: 'Junior Financial Controller and Product Owner, Oct 2025 to Sep 2026',
    start: 'Oct 2025',
    end: 'Now',
    summary: 'Product Owner of an internal AI finance platform, after a year as the controller who used it.',
    key: [
      'Turned the finance team’s pain points into PRDs, user stories and a prioritised roadmap for an internal platform of 7 AI agents, which the engineering team builds.',
      'Helped cut the month-end close from about a week to 2-3 hours (working-time estimate) with the platform and the engineering team, keeping a human review on every close.',
      'Redesigned management reports in Power BI around the questions leaders needed answered, cutting preparation from about a day to 2 hours.',
    ],
    more: [
      'Worked on Zoho integration requirements, and supported ERP requirements gathering and sign-off with the Finance, Operations, PMO and Technology teams.',
      'As Financial Controller: budgets, forecasts, a six-month cash plan, plan-versus-actual analysis, and monthly, quarterly and annual reports.',
      'As Financial Controller: documented finance SOPs after an audit.',
      'In business development: support client discovery, outreach and pitching for 2 leads in Qatar.',
    ],
    tools: 'PRD, user stories, roadmap, Jira, Power BI, Excel',
    featured: true,
    link: { href: '/work/intelligent-finance-platform/', label: 'Read the platform case study' },
  },
  {
    org: 'PwC Vietnam',
    context: 'Salesforce CRM rollout for a banking client',
    role: 'Salesforce Consulting Intern',
    start: 'Aug 2026',
    end: 'Oct 2026',
    summary: 'Requirements, UAT and PMO support on a bank’s CRM rollout.',
    key: [
      'Wrote the BRD, the handover document and 6 user stories for the Opportunity and Lead Management module.',
      'Supported retesting of 12 UAT defects with development, QA, architecture and DevOps.',
    ],
    more: ['Supported PMO coordination and project tracking.'],
    tools: 'BRD, user stories, UAT; Salesforce as project context',
    featured: true,
  },
  {
    org: 'AVT Consulting and Technology',
    context: 'AI avatar and virtual human platform for livestream hosting',
    role: 'Project Management Intern',
    start: 'Jul 2025',
    end: 'Oct 2025',
    summary: 'Requirement documents and Scrum support for an AI product.',
    key: [
      'Prepared and maintained PRD, BRD and SRS documents, covering functional and non-functional requirements.',
      'Hosted daily stand-ups and took part in 3 of the project’s 5 sprints, working with business, technology and design teams.',
      'Co-supported 2 product demos at Startup Showcase Expo 2025 x VINASA for 60+ attendees.',
    ],
    tools: 'PRD, BRD, SRS, Scrum, Jira',
  },
  {
    org: 'Tbrain.AI',
    context: 'AI training data, part-time and remote',
    role: 'AI Quality Assurance Analyst Intern',
    start: 'Jun 2025',
    end: 'Feb 2026',
    summary: 'Quality checks on AI training data and model outputs.',
    key: [
      'Checked AI model outputs against functional requirements, and flagged mislabelled or inconsistent samples for retraining.',
      'Supported UAT and data validation, and contributed to annotation specifications and data-mapping documents.',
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
      'Worked on direct sales, newsletters and paid ads while the company’s Instagram grew from just over 600 to more than 1,000 followers.',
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
    items: 'PRDs, roadmap and prioritisation, problem framing, scope decisions, testing support',
    where: 'ATNS platform, Kip, Floaty',
  },
  {
    name: 'Data',
    items: 'SQL, Power BI, Excel, Python (pandas), R',
    where: 'ATNS reporting, Reset readiness, thesis',
  },
  {
    name: 'Domain',
    items: 'Payments and reconciliation, month-end close, budgeting and forecasting, CRM, AI output quality',
    where: 'SmartOSC, ATNS, PwC, Tbrain.AI',
  },
  {
    name: 'Tools',
    items: 'Jira, Miro, draw.io, Figma, Google Slides',
    where: 'Client and team documentation',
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
    kind: 'Work product at ATNS InfoTech',
    status: { label: 'In use internally', tone: 'shipped' },
    when: 'October 2025 to now',
    problem: 'Month-end close took about a week of manual entry and checking, so management saw the numbers late.',
    myPart: 'Product Owner: requirements, user stories and roadmap. The engineering team builds the platform and its 7 AI agents.',
    decision: 'Keep a person reviewing every close, because the AI is right about 94% of the time on common tasks, not always.',
    evidence: 'Close time from about a week to 2-3 hours, a working-time estimate that includes the review.',
  },
  {
    slug: 'kip',
    title: 'Kip',
    kind: 'Personal project',
    status: { label: 'Working demo, simulated banks', tone: 'demo' },
    when: 'December 2026',
    problem: 'People who have just sent money to a scammer report late or incompletely, and then hear nothing from the bank.',
    myPart: 'Solo project: research, requirements, product decisions and reviews.',
    decision: 'Design for the victim’s own bank, not an e-wallet, after reading the banking association’s Decision 71.',
    evidence: 'A live demo, 8 case states and 10 transitions checked in the database, and public code and tests.',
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
    problem: 'Borrowers cannot easily see what they will pay once a promotional loan rate ends.',
    myPart: 'Solo project: requirements, scope, product decisions and reviews.',
    decision: 'Let AI only read the contract. The user confirms every field, and ordinary code does all the loan maths.',
    evidence: 'A live app, 196 unit tests, and 6 loan cases checked against an independent calculation.',
    live: { href: 'https://floaty-ibow.vercel.app/#/mau', label: 'Open it with sample data' },
    code: 'https://github.com/hqanhpham-dot/floaty',
    shots: { phone: '/img/fl-loan.webp', alt: 'Floaty on a phone: a sample home loan showing the payment after the promo period ends' },
  },
];

export const moreWork = [
  { title: 'Reset readiness', note: 'SQL analysis on synthetic data, 2026', text: 'The lender’s side of Floaty: 10 SQL queries on 40,000 synthetic home loans to find who may struggle when promo rates end, and whether an early warning is worth sending.', href: '/work/reset-readiness/' },
  { title: 'Home Credit Vietnam product case', note: 'H4TF, team leader, semi-finalist, 2026', text: 'With the team, reframed a digital lending complaint as a problem of decision confidence, and designed a Customer, System, AI and Human workflow with a five-phase rollout roadmap.' },
  { title: '9 to 5: Office Survival', note: 'Playable browser game, side project, 2026', text: 'A comedy game about a first day at work, with inbox, invoice, reconciliation and presentation mini-games and 12 endings.', href: '/work/office-survival/' },
  { title: 'Shotlist', note: 'Prototype, not hosted, 2026', text: 'Turns a product brief into three video ad concepts, nine hooks to test and checked prompts for video models.', href: '/work/shotlist/' },
  { title: 'Vietnam’s pharmaceutical imports', note: 'Graduation thesis in progress, FTU', text: 'What drives Vietnam’s pharmaceutical imports, studied with a gravity model in R.' },
  { title: 'Economic uncertainty and food security in Vietnam', note: 'Student research, consolation prize, 2026', text: 'A time-series study with ARDL models.' },
  { title: 'Retail fulfilment analysis', note: 'Independent project, synthetic data', text: 'Located a warehouse-level fulfilment anomaly in about 6,000 synthetic orders with Python, SQL and Excel.' },
] as { title: string; note: string; text: string; href?: string }[];

// Documents shown on the home page. All of them come from Kip, a personal project, so nothing here is a client document.
export const samples = [
  { type: 'BRD excerpt', title: 'Business need, scope and measures', what: 'Why the product exists, what is in and out, and what is still an assumption.', href: '/ba-documentation/#brd' },
  { type: 'User stories', title: 'Five stories with acceptance criteria', what: 'Given, When, Then, including what happens when the user has no answer.', href: '/ba-documentation/#stories' },
  { type: 'Use case and flow', title: 'Asking a customer for missing details', what: 'Main flow, alternatives and exceptions, with a swimlane diagram.', href: '/ba-documentation/#use-case' },
  { type: 'Traceability', title: 'From requirement to rule to test', what: 'Ten requirements, each linked to the automated test that checks it.', href: '/ba-documentation/#traceability' },
];

// Each BA skill with the evidence for it, shown on the BA documentation page.
export const competencies = [
  { skill: 'Requirements discovery', work: 'Client workshops on payment rules at SmartOSC; finance team pain points at ATNS', site: 'The payment questions; Kip’s problem framing', href: '/work/payment-requirements/#questions' },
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
  { title: 'Start from the rules and the data', text: 'Reading the banking association’s process showed that a scam report goes through the victim’s own bank. That changed who Kip is for.', proof: { label: 'Kip: the problem', href: '/work/kip/#problem' } },
  { title: 'Ask about the exceptions early', text: 'On the payment platform, I asked how failed and mismatched payments should be handled before writing the requirements for them.', proof: { label: 'The payment questions', href: '/work/payment-requirements/#questions' } },
  { title: 'Keep the scope small', text: 'Floaty has no account, no bank connection and no lending features, which kept privacy, cost and regulation simple.', proof: { label: 'Floaty: scope', href: '/work/floaty/#scope' } },
  { title: 'Review the first version', text: 'I list the problems a user would run into and fix the most important first. In Kip, this found a KPI that was counting the wrong cases.', proof: { label: 'Kip: reviews', href: '/work/kip/#reviews' } },
];
