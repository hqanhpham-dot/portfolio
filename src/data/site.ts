// All profile content in one place. Edit here to update the site.
// Every fact below comes from the owner's CV or her own answers; do not add unverified claims.

export const profile = {
  name: 'Phạm Hoàng Quỳnh Anh',
  nameAscii: 'Pham Hoang Quynh Anh',
  short: 'Quỳnh Anh',
  role: 'Business analyst and product owner',
  location: 'Hanoi, Vietnam',
  email: 'hq.anhpham@gmail.com',
  phone: '(+84) 945 454 165',
  linkedin: 'https://linkedin.com/in/quynh-anh-pham-945923161',
  cv: '/cv/Pham-Hoang-Quynh-Anh-CV.pdf',
  description:
    'Quỳnh Anh is a business analyst and product owner in Hanoi working between finance, business and technology: AI finance tooling, fintech requirements and product case studies.',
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
    context: 'Digital commerce and technology consultancy',
    role: 'Fresher Business Analyst',
    start: 'Oct 2026',
    end: 'Now',
    summary: 'Requirements for a global client’s fintech platform, and presales for new projects.',
    did: [
      'Translate the client’s fintech platform requirements into user stories, use cases and process flows inside Scrum sprints.',
      'Support presales in winning client projects, including AI agent solutions on Microsoft Azure for a council client.',
    ],
    tools: 'Scrum, user stories, use cases, process flows, Microsoft Azure',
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
    role: 'Junior Financial Controller and Product Owner',
    start: 'Oct 2025',
    end: 'Now',
    summary: 'Runs the month-end close and owns the internal AI finance platform that now does much of it.',
    did: [
      'Cut month-end close from about a week to 2 hours as Product Owner of the Intelligent Finance Platform, an internal product with 7 AI agents.',
      'Turned the finance team’s pain points into PRDs, user stories and a prioritised roadmap, and checked each feature against a live close before release.',
      'Reduced management report preparation from a day to about 2 hours with Power BI dashboards connected to the monthly P&L.',
      'Since August 2026, also write business plans and support go-to-market work for Qatar; generated 2 new leads through pitching, client meetings and outreach.',
    ],
    tools: 'PRD, backlog and roadmap, Power BI, Excel',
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
      'Co-coordinated 2 product demo sessions at Startup Showcase Expo 2025 x VINASA for 60+ attendees.',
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
    where: 'Product Owner of the ATNS finance platform; the Giờ Vàng and H4TF product cases',
  },
  {
    name: 'Business analysis and delivery',
    items: 'BRD, FRD, SRS, use cases, BPMN process flows, UAT, Agile Scrum, Jira, Confluence, Salesforce',
    where: 'Bank CRM release at PwC; fintech requirements at SmartOSC',
  },
  {
    name: 'Data and analytics',
    items: 'SQL, Python (pandas), R for panel econometrics and time series, Power BI, Excel, simple simulation',
    where: 'Graduation thesis; Power BI reporting at ATNS; the Giờ Vàng dispersal model',
  },
  {
    name: 'Finance and strategy',
    items: 'Financial controlling, month-end close, management reporting, business plans, go-to-market research',
    where: 'Financial Controller and business development at ATNS',
  },
  {
    name: 'AI and automation',
    items: 'AI agents in finance workflows, Gemini API, prompt design, n8n workflow automation',
    where: 'ATNS platform; Shotlist; AI QA at Tbrain.AI',
  },
];

export const education = [
  {
    title: 'Bachelor of International Economics',
    where: 'Foreign Trade University, Hanoi',
    when: 'Sep 2023 – Dec 2026 (expected)',
    note: 'GPA 3.66 / 4.0. IELTS 7.0.',
  },
];

export const awards = [
  { title: 'Top 5, H4TF Product Management Season 3', note: 'House Credit Vietnam × AIESEC, team leader, 2026' },
  { title: 'Consolation Prize, FTU Student Scientific Research', note: 'Economic uncertainty and food security in Vietnam, 2026' },
  { title: 'IBM Product Manager Professional Certificate', note: '2024' },
  { title: 'DataCamp SQL Associate', note: '2026' },
  { title: 'Youth Union Secretary, FTU', note: 'Leading a 28-person class team for 3 years; helped run a faculty conference of about 300 attendees' },
];

export type Work = {
  slug: string;
  title: string;
  kind: string;
  when: string;
  lead: string;
  points: string[];
  image: string;
  imageAlt: string;
  tags: string[];
};

export const work: Work[] = [
  {
    slug: 'gio-vang',
    title: 'Giờ Vàng',
    kind: 'Fintech concept with a working prototype',
    when: 'December 2026',
    lead: 'Banks and e-wallets in Vietnam warn people well before a transfer, but very little helps victims in the hour after. I designed a closed loop from the victim’s phone to the receiving bank and built both sides.',
    points: ['14 published scam cases coded into four insights', 'A simulation showing the victim and the bank both need to be faster', 'A four-step victim flow and a fraud-ops console'],
    image: '/img/gv-hero.jpg',
    imageAlt: 'Giờ Vàng prototype: a phone flow on the left and a fraud-operations queue on the right',
    tags: ['Fintech', 'Research', 'Prototype'],
  },
  {
    slug: 'intelligent-finance-platform',
    title: 'Intelligent Finance Platform',
    kind: 'Shipped at ATNS InfoTech',
    when: 'live since October 2025',
    lead: 'An internal platform with 7 AI agents for invoices, bank reconciliation and expense checks. I am its Product Owner and one of its daily users.',
    points: ['Month-end close from about a week to 2 hours', 'Management reports from a day to about 2 hours', 'Why invoice capture came first, and what broke along the way'],
    image: '',
    imageAlt: '',
    tags: ['AI', 'Finance', 'Product ownership'],
  },
  {
    slug: 'shotlist',
    title: 'Shotlist',
    kind: 'AI product prototype',
    when: 'December 2026',
    lead: 'A tool that turns a product brief into three video ad concepts, nine hooks to test, a timed storyboard and prompts for video models, with rule-based checks on every AI output.',
    points: ['Plan first, generate later', 'Deterministic checks on top of the language model', 'Hooks framed as an A/B test, not a single answer'],
    image: '/img/shotlist.jpg',
    imageAlt: 'Shotlist: a brief form beside three ad concepts and a storyboard',
    tags: ['AI', 'Growth', 'Prototype'],
  },
];

export const moreWork = [
  { title: 'House Credit Vietnam product case', note: 'AIESEC H4TF, team leader, top 5, 2026', text: 'Reframed a lending complaint as a decision-confidence problem through user research, then designed a Customer, System, AI and Human workflow in BPMN with a 5-phase, $220K rollout plan.' },
  { title: 'MoMo Talent CreditTech case', note: '2026', text: 'A full product case defending a 20–35% annual consumer loan rate, with PM structure and BPMN process diagrams.' },
  { title: 'Determinants of Vietnam’s pharmaceutical imports', note: 'Graduation thesis, FTU, 2026', text: 'A gravity-model panel of 649 observations across 59 exporting countries, estimated with PPML and fixed effects and tested with 13 robustness checks in R.' },
  { title: 'Economic uncertainty and food security in Vietnam', note: 'Student research, consolation prize, 2026', text: 'A monthly 2008–2023 series with a PCA-based digitalisation index, estimated with ARDL models.' },
  { title: 'Retail fulfilment BI analysis', note: 'Independent project', text: 'Found a warehouse-level fulfilment anomaly through SQL root-cause analysis of a synthetic 6,000-order dataset across 4 regions and 3 warehouses.' },
];
