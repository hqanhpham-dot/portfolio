// All profile content in one place. Edit here to update the site.
// Every fact below comes from the owner's CV or her own answers; do not add unverified claims.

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
    'Quỳnh Anh is an early-career business analyst in Hanoi. She works on fintech requirements and finance processes, and has built two working fintech demos, Kip and Floaty.',
  availability: 'Graduating from Foreign Trade University in December 2026 and available full-time from February 2027. Looking for Business Analyst, Product Analyst, Associate Product Manager or graduate programme roles. Based in Hanoi and open to relocating, including to Ho Chi Minh City.',
};

export type Job = {
  org: string;
  context: string;
  role: string;
  start: string;
  end: string;
  summary: string;
  did: string[];
  tools?: string;
};

export const jobs: Job[] = [
  {
    org: 'SmartOSC',
    context: 'Digital commerce and technology consultancy, full-time',
    role: 'Fresher Business Analyst',
    start: 'Oct 2026',
    end: 'Now',
    summary: 'Requirements for a global client’s fintech platform, and presales for new projects.',
    did: [
      'Run discovery workshops and stakeholder interviews for a global client’s fintech platform, then map as-is and to-be processes and the gaps between them.',
      'Write user stories, acceptance criteria and Figma wireframes, prioritise the backlog for Scrum sprints and support QA during UAT.',
      'Prepare work breakdown structures and effort estimates, maintain a requirements traceability matrix and manage change requests.',
      'Support presales with proposals and effort estimates, including an AI agent solution on Microsoft Azure for a council client.',
    ],
    tools: 'Discovery workshops, as-is and to-be process maps, user stories, acceptance criteria, Figma, WBS, traceability matrix, Scrum',
  },
  {
    org: 'PwC Vietnam',
    context: 'Salesforce CRM rollout for a leading Vietnamese bank',
    role: 'Salesforce Consulting Intern',
    start: 'Jul 2026',
    end: 'Oct 2026',
    summary: 'Functional analysis and PMO work on a bank’s CRM release.',
    did: [
      'Delivered functional analysis for the Opportunity and Lead Management module: user stories, a BRD and process flows.',
      'Tracked about 140 of 291 Release 1.5 user stories (48%) as PMO, with weekly and monthly status reports.',
      'Handled 12 UAT defects raised by the client’s testers, coordinating fixes across development, QA, technical architecture and DevOps.',
    ],
    tools: 'Salesforce, BRD, UAT, release tracking',
  },
  {
    org: 'ATNS InfoTech',
    context: 'Technology services company, remote role',
    role: 'Business Development and Product Owner',
    start: 'Oct 2025',
    end: 'Now',
    summary: 'Business development and product ownership since October 2026; Junior Financial Controller from October 2025 to September 2026.',
    did: [
      'Now: write business plans and support go-to-market work for Qatar and Germany; in Qatar, generated 2 new leads through pitching, client meetings and outreach.',
      'Now: Product Owner of the Intelligent Finance Platform, an internal product with 7 AI agents; set priorities with the engineering team and check new features against the live close.',
      'As Financial Controller: cut month-end close from about a week to 2-3 hours with the platform, after turning the finance team’s pain points into PRDs, user stories and a prioritised roadmap.',
      'As Financial Controller: prepared budgets, forecasts and cash flow reports, plus quarterly and annual reports for management. Accountants handled payments; my side was finance and reporting.',
      'As Financial Controller: reported on receivables, payables and payroll, compiled data for the external tax provider, worked with auditors and wrote SOPs for the finance and accounting team.',
      'Reduced management report preparation from a day to about 2 hours with Power BI dashboards connected to the monthly P&L.',
    ],
    tools: 'Budgeting, forecasting, cash flow, PRD, backlog and roadmap, Power BI, Excel',
  },
  {
    org: 'AVT Consulting and Technology',
    context: 'AI avatar and virtual human platform for livestream hosting',
    role: 'Project Management Intern',
    start: 'Jul 2025',
    end: 'Oct 2025',
    summary: 'Requirements and sprint coordination for an AI product, joining mid-project.',
    did: [
      'Defined customer journeys and functional and non-functional requirements (PRD, BRD, SRS).',
      'Coordinated sprint planning across business, tech and design for 3 of the project’s 5 Scrum sprints.',
      'Co-organised 2 product demo sessions at Startup Showcase Expo 2025 x VINASA for 60+ attendees.',
    ],
    tools: 'PRD, BRD, SRS, Scrum, Jira',
  },
  {
    org: 'Tbrain.AI',
    context: 'AI training data, part-time and remote',
    role: 'AI Quality Assurance Analyst Intern',
    start: 'Jun 2025',
    end: 'Feb 2026',
    summary: 'Quality checks on AI training data.',
    did: [
      'Flagged mislabelled samples in AI model training data for retraining during UAT.',
      'Contributed to redesigning annotation and data-mapping pipelines, supporting an estimated 12% reduction in release time.',
    ],
  },
  {
    org: 'Fotoground Vietnam',
    context: 'Real estate photo editing, part-time',
    role: 'Sales and Marketing Associate',
    start: 'Jul 2024',
    end: 'Feb 2025',
    summary: 'Customer segmentation and paid social for a B2B service.',
    did: [
      'Segmented the market into 3 customer groups and improved Instagram ad targeting through A/B testing.',
      'Evaluated campaign ROI and turned it into growth actions: newsletters, promotions, outreach, a referral programme and partnerships.',
    ],
  },
];

export const skills = [
  {
    name: 'Business and product thinking',
    items: 'Problem framing, user research, PRDs, user stories and acceptance criteria, roadmaps, journey maps',
    where: 'Product Owner of the ATNS finance platform; Kip and Floaty; the H4TF product case',
  },
  {
    name: 'Business analysis and delivery',
    items: 'BRD, FRD, SRS, use cases, BPMN process flows, UAT, Agile Scrum, Jira, Confluence, Salesforce',
    where: 'Bank CRM release at PwC; fintech requirements at SmartOSC',
  },
  {
    name: 'Data and analytics',
    items: 'SQL, Python (pandas), R for panel econometrics and time series, Power BI, Excel, simple simulation',
    where: 'Reset readiness SQL analysis; graduation thesis; Power BI reporting at ATNS; the loan maths in Floaty',
  },
  {
    name: 'Finance and strategy',
    items: 'Budgeting, forecasting, cash flow, month-end close, quarterly and annual reporting, receivables and payables, audit and tax support, SOPs, business plans',
    where: 'Financial Controller, then business development, at ATNS',
  },
  {
    name: 'AI and automation',
    items: 'AI agents in finance workflows, Gemini API, prompt design, n8n workflow automation',
    where: 'ATNS platform; contract reading in Floaty; Shotlist; AI QA at Tbrain.AI',
  },
  {
    name: 'Shipping and quality',
    items: 'Acceptance criteria turned into automated checks, accessibility (WCAG AA, axe), release checks, free-tier hosting (Vercel, Supabase, Cloudflare Pages)',
    where: 'Kip and Floaty (working demos); release checks against the real close at ATNS',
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
  { title: 'Top 5, H4TF Product Management Season 3', note: 'Home Credit Vietnam × AIESEC, team leader, 2026' },
  { title: 'Consolation Prize, FTU Student Scientific Research', note: 'Economic uncertainty and food security in Vietnam, 2026' },
  { title: 'IBM Product Manager Professional Certificate', note: '2024' },
  { title: 'DataCamp SQL Associate', note: '2026' },
  { title: 'Youth Union Secretary, FTU', note: 'Leading a 28-person class team for 3 years; helped run a faculty conference of about 300 attendees' },
];

export type Status = { label: string; tone: 'shipped' | 'demo' | 'proto' };

export type Work = {
  slug: string;
  title: string;
  kind: string;
  status: Status;
  myRole: string;
  when: string;
  lead: string;
  points: string[];
  tags: string[];
  live?: { href: string; label: string };
  code?: string;
  shots?: { desktop?: string; phone?: string; alt: string };
  figure?: { src: string; w: number; h: number; alt: string };
};

// Order = order on the home page. The work product comes first: it is the only one with real users and results.
// Kip second (the most complete personal project), Floaty third, then the SQL analysis built on Floaty's question.
export const work: Work[] = [
  {
    slug: 'intelligent-finance-platform',
    title: 'Intelligent Finance Platform',
    kind: 'Work product at ATNS InfoTech',
    status: { label: 'In use internally', tone: 'shipped' },
    myRole: 'Product Owner (and Financial Controller until September 2026); the engineering team builds it',
    when: 'October 2025 to now',
    lead: 'An internal platform with 7 AI agents for invoices, bank reconciliation and expense checks. I am its Product Owner, and as Financial Controller until September 2026 I also used it every month.',
    points: [
      'Month-end close from about a week to 2-3 hours',
      'Management reports from a day to about 2 hours',
      'About 94% of AI outputs correct, so a person still reviews each close',
    ],
    tags: ['AI', 'Finance', 'Product ownership'],
  },
  {
    slug: 'kip',
    title: 'Kip',
    kind: 'Personal project',
    status: { label: 'Working demo, simulated banks', tone: 'demo' },
    myRole: 'Solo: research, requirements, product decisions and delivery',
    when: 'December 2026',
    lead: 'A demo for people in Vietnam who have just sent money to a scammer. They file one structured report to their own bank and can follow its progress, while bank staff handle the same case in a separate view. The design follows the Vietnam Banks Association’s reporting process.',
    points: [
      'Turned the banking association’s reporting process (Decision 71) into an 8-state case lifecycle with clear owners',
      'Customer app and bank console share one append-only case history',
      'Two product reviews of the first build found eight P0 gaps; all eight are fixed',
    ],
    tags: ['Fintech', 'B2B2C', 'Working product'],
    live: { href: 'https://kip-navy.vercel.app', label: 'Try the live demo' },
    code: 'https://github.com/hqanhpham-dot/kip',
    shots: { desktop: '/img/kip-queue.webp', phone: '/img/kip-case.webp', alt: 'Kip: the bank console’s case queue, with the customer’s case timeline on a phone' },
  },
  {
    slug: 'floaty',
    title: 'Floaty',
    kind: 'Personal project',
    status: { label: 'Public working app, no tracked users yet', tone: 'demo' },
    myRole: 'Solo: product decisions, requirements, design and build',
    when: 'December 2026',
    lead: 'Many home and car loans in Vietnam start with a low promotional rate and then float. Floaty estimates what a borrower will pay after the promotion ends, and compares keeping the loan, paying part of it early, or refinancing.',
    points: [
      'Loan maths is plain code, checked against an independently written reference in 6 cases',
      'AI only reads contract images; every field it suggests waits for the user to confirm it',
      'No account or bank connection; loan data stays in the browser. AI reading is limited to built-in sample contracts, so no real contract leaves the phone',
    ],
    tags: ['Fintech', 'Consumer', 'Working product'],
    live: { href: 'https://floaty-ibow.vercel.app/#/mau', label: 'Try it with sample data' },
    code: 'https://github.com/hqanhpham-dot/floaty',
    shots: { phone: '/img/fl-loan.webp', alt: 'Floaty on a phone: a sample home loan showing the payment after the promo period ends' },
  },
  {
    slug: 'reset-readiness',
    title: 'Reset readiness',
    kind: 'Personal project, SQL analysis',
    status: { label: 'Analysis on synthetic data', tone: 'proto' },
    myRole: 'Solo: question, synthetic data design, SQL, analysis and recommendation',
    when: 'December 2026',
    lead: 'The lender’s side of Floaty. On a synthetic book of 40,000 home loans, I used SQL to size the wave of loans leaving their promo rate, find who will struggle, rank who to call first, and read a randomised pilot of an early warning.',
    points: [
      'In the pilot, late payments of 30+ days fell from 3.66% to 2.57%, but customers leaving rose from 6.97% to 9.29%',
      'On stated cost assumptions, warning everyone loses about 147m ₫ per 1,000 customers',
      'Recommends pairing the warning with a retention step and a three-arm test',
    ],
    tags: ['SQL', 'Experiment', 'Lending'],
    code: 'https://github.com/hqanhpham-dot/floaty/tree/main/analytics',
    figure: { src: '/img/rr-experiment.svg', w: 520, h: 354, alt: 'Chart from the pilot: late payments fall with the warning, while customers refinancing out rise' },
  },
];

export const moreWork = [
  { title: '9 to 5: Office Survival', note: 'Playable browser game, side project, 2026', text: 'A comedy game about a first day at work, with inbox, invoice, reconciliation and presentation mini-games and 12 endings. Tested with automated playthroughs; not yet with real players.', href: '/work/office-survival/' },
  { title: 'Shotlist', note: 'Prototype, not hosted, one day, 2026', text: 'Turns a product brief into three video ad concepts, nine hooks to test and checked prompts for video models.', href: '/work/shotlist/' },
  { title: 'Home Credit Vietnam product case', note: 'AIESEC H4TF, team leader, top 5, 2026', text: 'Reframed a lending complaint as a decision-confidence problem through user research, then designed a Customer, System, AI and Human workflow in BPMN with a 5-phase, $220K rollout plan.' },
  { title: 'Determinants of Vietnam’s pharmaceutical imports', note: 'Graduation thesis, FTU, 2026', text: 'A gravity-model panel of 649 observations across 59 exporting countries, estimated with PPML and fixed effects and tested with 13 robustness checks in R.' },
  { title: 'Economic uncertainty and food security in Vietnam', note: 'Student research, consolation prize, 2026', text: 'A monthly 2008-2023 series with a PCA-based digitalisation index, estimated with ARDL models.' },
  { title: 'Retail fulfilment BI analysis', note: 'Independent project', text: 'Found a warehouse-level fulfilment anomaly through SQL root-cause analysis of a synthetic 6,000-order dataset across 4 regions and 3 warehouses.' },
] as { title: string; note: string; text: string; href?: string }[];

// Artifacts on the case-study pages, listed on the home page for BA and product hiring managers.
export const samples = [
  { type: 'BPMN', title: 'Reporting a scam transfer, across four parties', what: 'Victim, Kip, the victim’s bank and the receiving bank, following Decision 71.', href: '/work/kip/#process' },
  { type: 'State model', title: 'Kip case lifecycle and who may change it', what: '8 states, 10 transitions, each owned by one role and enforced in the database.', href: '/work/kip/#lifecycle' },
  { type: 'Business rules', title: 'Permissions and rules in Kip', what: 'What a customer, staff member, team lead and support can see and do.', href: '/work/kip/#rules' },
  { type: 'Before / after', title: 'Month-end close at ATNS', what: 'Manual steps before, AI agents plus a human review gate after.', href: '/work/intelligent-finance-platform/#before-after' },
  { type: 'Data flow', title: 'Where AI stops and plain calculation starts in Floaty', what: 'What stays in the browser, what is sent to the AI service, and what the user must confirm.', href: '/work/floaty/#architecture' },
  { type: 'SQL analysis', title: 'Who to call first when promo rates end', what: 'A scored priority list built with window functions and a running balance total.', href: '/work/reset-readiness/#priority' },
  { type: 'Experiment readout', title: 'A warning that cut late payments but pushed customers out', what: 'A randomised pilot with a guardrail metric, a power check and a value model.', href: '/work/reset-readiness/#experiment' },
  { type: 'Prioritisation', title: 'Review findings ranked P0 to P2', what: 'Gaps found in my own builds, why each was ranked, and what shipped.', href: '/work/kip/#reviews' },
];

// Each BA skill with the evidence for it. "At work" comes from the CV; "On this site" links to artifacts.
export const competencies = [
  { skill: 'Requirement elicitation', work: 'Finance team pain points into PRDs at ATNS; a global client’s requirements at SmartOSC', site: 'Kip and Floaty problem framing from regulation and press cases' },
  { skill: 'BRD, FRD, SRS', work: 'BRD for a bank’s CRM module at PwC; PRD, BRD and SRS at AVT', site: 'Kip business rules and permissions' },
  { skill: 'User stories and acceptance criteria', work: 'User stories at PwC and SmartOSC', site: 'Kip and Floaty: business rules written down, then kept as automated tests' },
  { skill: 'Process modelling (BPMN)', work: 'Process flows at PwC and SmartOSC; 4-lane BPMN in the H4TF case', site: 'Kip reporting process; ATNS before and after' },
  { skill: 'Stakeholder management', work: 'Weekly and monthly status reports as PMO; coordinating development, QA, architecture and DevOps on UAT defects at PwC', site: 'Kip stakeholder map' },
  { skill: 'UAT and release checks', work: '12 UAT defects handled at PwC; each ATNS feature checked against a live close', site: 'Test evidence on the Kip and Floaty pages' },
  { skill: 'SQL and data analysis', work: 'Power BI reporting on the monthly P&L at ATNS; DataCamp SQL Associate', site: 'Reset readiness: 10 SQL queries, a randomised pilot readout and a value model; KPI definitions in Kip' },
  { skill: 'Agile delivery', work: 'Scrum at SmartOSC and AVT; backlog and roadmap at ATNS', site: 'Review rounds and release order in Kip and Floaty' },
];

// How I work: one method, each step backed by something on this site.
export const method = [
  {
    n: '01',
    title: 'Start from the rules and the data',
    text: 'Before designing Kip, I read the banking association’s scam-reporting process. It showed that the report goes through the victim’s own bank, which changed who the product is for.',
    proof: { label: 'Kip: the problem', href: '/work/kip/#problem' },
  },
  {
    n: '02',
    title: 'Keep the scope small',
    text: 'Floaty has no account, no bank connection and no lending features. Leaving these out kept privacy, running cost and regulatory questions simple.',
    proof: { label: 'Floaty: scope', href: '/work/floaty/#scope' },
  },
  {
    n: '03',
    title: 'Test with real work',
    text: 'At ATNS, each feature is checked against an actual month-end close before release, not only against test data. Both personal projects run as working demos.',
    proof: { label: 'ATNS: approach', href: '/work/intelligent-finance-platform/#approach' },
  },
  {
    n: '04',
    title: 'Review the first version',
    text: 'After a first version, I list the problems a user would run into and fix the most important ones first. In Kip, this found a KPI that was counting the wrong cases.',
    proof: { label: 'Kip: PM reviews', href: '/work/kip/#reviews' },
  },
];
