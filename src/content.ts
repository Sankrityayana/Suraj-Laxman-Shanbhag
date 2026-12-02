export const profile = {
  name: 'Suraj Laxman Shanbhag',
  role: 'Security engineer',
  email: 'shanbhagsuraj@outlook.com',
  location: 'India, Remote',
  status: 'Open to security roles',
  standfirst:
    'I work on detection and incident response: turning security telemetry into alerts an analyst can act on, and being clear about what each one does and does not prove.',
  intro:
    'My background is in security operations, with growing work in machine learning for detection. I care about evidence, careful language, and tools that respect the people using them.',
  socials: [
    { name: 'GitHub', handle: 'github.com/Sankrityayana', href: 'https://github.com/Sankrityayana/' },
    { name: 'LinkedIn', handle: 'linkedin.com/in/suraj-shanbhag', href: 'https://www.linkedin.com/in/suraj-shanbhag/' },
    {
      name: 'Website',
      handle: 'suraj-laxman-shanbhag.vercel.app',
      href: 'https://suraj-laxman-shanbhag.vercel.app/',
    },
  ],
  currently: [
    { when: 'Nov', what: 'Microsoft Sentinel detection lab' },
    { when: 'Oct', what: 'Threat intelligence and phishing workbench' },
    { when: 'Sep', what: 'MailTrace — email threat analysis' },
    { when: 'Sep', what: 'Attack forecasting with an LSTM' },
  ],
}

export type Category = 'Security' | 'Machine learning' | 'Tooling'

export interface Project {
  slug: string
  num: string
  title: string
  category: Category
  year: string
  summary: string
  role: string
  meta: { label: string; value: string }[]
  figures: { value: string; label: string }[]
  overview: string
  steps: string[]
  detections?: { name: string; detail: string }[]
  eventIds?: { id: string; use: string }[]
  skills?: string[]
  outcomes?: string[]
  limitations?: string
  learned: string
  link?: string
  keywords?: string[]
}

export const categories: Category[] = ['Security', 'Machine learning', 'Tooling']

export const projects: Project[] = [
  {
    slug: 'sentinel-detection-lab',
    num: '01',
    title: 'Microsoft Sentinel Threat Detection & Incident Investigation Lab',
    category: 'Security',
    year: '2026',
    role: 'Security Operations Lab Developer',
    summary:
      'An Azure-based SOC lab: Windows security telemetry collected in Microsoft Sentinel, eight KQL hunting queries, three scheduled detections, and six investigations documented.',
    meta: [
      { label: 'Role', value: 'SOC Lab Developer' },
      { label: 'Year', value: '2026' },
      { label: 'Type', value: 'Azure SIEM lab' },
      { label: 'Status', value: 'Lab' },
    ],
    figures: [
      { value: '8', label: 'KQL hunting queries' },
      { value: '3', label: 'Scheduled detections' },
      { value: '6', label: 'Case records' },
    ],
    overview:
      'I built a single-endpoint Security Operations Center lab on Microsoft Sentinel and Azure Log Analytics so I could practise the whole analyst workflow in one place: collect the telemetry, hunt with KQL, write detections, triage what they return, investigate the events, correlate the evidence, and write down a decision. Doing each step properly, rather than reading about it, was the point of the exercise.',
    steps: [
      'Configured Microsoft Sentinel and an Azure Log Analytics workspace for centralised monitoring, with a Windows Server 2022 endpoint as the monitored asset.',
      'Deployed the Azure Monitor Agent and set up Data Collection Rules to bring Windows telemetry into the workspace, then confirmed the events were arriving before writing any detection logic.',
      'Worked through Windows Security Event Logs covering authentication, process creation, PowerShell execution, account and group enumeration, privilege use and scheduled-task activity (Event IDs 4624, 4625, 4688, 4673, 4702, 4799 and 4104).',
      'Wrote eight KQL threat-hunting queries across authentication, process creation, PowerShell execution, account enumeration, privilege use and scheduled-task modification.',
      'Built three scheduled analytics detection use cases, and tuned them by working through time windows, thresholds and event grouping.',
      'Investigated events using timestamps, EventRecordIds, process information and account context, and recorded six investigation cases with findings, correlations, dispositions and the limits of the evidence.',
    ],
    detections: [
      {
        name: 'Multiple failed logons',
        detail:
          'Raises an alert on five or more failed authentication events (Event ID 4625) for the same computer and account within a rolling five-minute window.',
      },
      {
        name: 'Suspicious PowerShell activity',
        detail:
          'Reviews PowerShell Script Block Logging (Event ID 4104) for indicators such as FromBase64String, EncodedCommand and DownloadString.',
      },
      {
        name: 'Local group enumeration',
        detail:
          'Looks for PowerShell-associated local group enumeration using Windows Event ID 4799.',
      },
    ],
    eventIds: [
      { id: '4624', use: 'Successful logon' },
      { id: '4625', use: 'Failed logon' },
      { id: '4688', use: 'Process creation' },
      { id: '4673', use: 'Privilege use' },
      { id: '4702', use: 'Scheduled task modified' },
      { id: '4799', use: 'Group membership enumerated' },
      { id: '4104', use: 'PowerShell script block' },
    ],
    skills: [
      'SIEM monitoring and security event analysis',
      'SOC workflows and alert triage',
      'Threat hunting and detection engineering',
      'Kusto Query Language (KQL)',
      'Microsoft Sentinel analytics rules',
      'Azure Log Analytics',
      'Windows Security Event Log analysis',
      'PowerShell activity monitoring',
      'Incident investigation and event correlation',
      'Timeline analysis and evidence documentation',
    ],
    outcomes: [
      'A working Azure-based monitoring environment, with the telemetry path from endpoint to workspace verified.',
      'Eight KQL hunting queries and three scheduled detection use cases in place.',
      'Six investigation records with findings, correlations and dispositions.',
      'The revised failed-logon query checked against a controlled five-event test dataset.',
    ],
    limitations:
      'This is an educational, single-endpoint lab rather than a production SOC deployment. Query-level validation and the investigation records are documented; some scheduled alert generation, incident creation and correlation behaviour is still to be observed under live conditions.',
    learned:
      'Working through the lab changed how carefully I write about detection. "It detects X" is a claim; "the query returns the expected records and the rule is enabled" is something I can stand behind, and being precise about that difference is part of doing the job well.',
    link: 'https://github.com/Sankrityayana/microsoft-sentinel-threat-detection-lab',
    keywords: [
      'SOC Analyst',
      'Security Operations',
      'SIEM',
      'Microsoft Sentinel',
      'Azure Sentinel',
      'KQL',
      'Threat Hunting',
      'Threat Detection',
      'Detection Engineering',
      'Incident Response',
      'Incident Investigation',
      'Windows Event Logs',
      'PowerShell Security',
      'Azure Log Analytics',
      'Security Monitoring',
      'Alert Triage',
    ],
  },
]

export interface Paper {
  title: string
  authors: string
  venue: string
  year: string
  status: 'Published' | 'Preprint' | 'In progress'
  link?: string
  abstract: string
}

/** Empty until the first write-up is ready. */
export const papers: Paper[] = []

export interface Experience {
  role: string
  org: string
  period: string
  location?: string
  summary: string
  points: string[]
  stack?: string[]
}

export const experienceStats = [
  { value: '80+', label: 'Students coordinated' },
  { value: '40+', label: 'Events supported' },
  { value: '40', label: 'Camp volunteers' },
  { value: '15+', label: 'Volunteer events' },
]

/** Corporate / internship roles. Empty until there are real ones. */
export const professionalExperience: Experience[] = []

export const experience: Experience[] = [
  {
    role: 'NSS Unit Leader',
    org: 'National Service Scheme (NSS) · Presidency University',
    period: 'Jan 2025 – Jun 2026',
    location: 'Bengaluru, Karnataka',
    summary:
      'Selected as an NSS Unit Leader, coordinating student volunteers and supporting community outreach, event operations and administrative work across university-level social service activities.',
    points: [
      'Coordinated and supported a team of 80+ student volunteers across NSS activities and university initiatives.',
      'Supported the execution of 40+ events, including community outreach, environmental drives and social awareness programmes.',
      'Coordinated 5-day and 2-day School Bell Camps involving around 40 volunteers across Bengaluru, Tumakuru and Kolar.',
      'Managed volunteer coordination, event logistics, participant communication, discipline and transportation arrangements.',
      'Contributed to the NSS technical team: data management, administrative operations and financial reporting.',
      'Supported the Viksit Bharat Youth Parliament 2025 District-Level Round at Presidency University — participant registration, transportation coordination, post-event formalities and documentation.',
    ],
    stack: [
      'Leadership',
      'Team management',
      'Event coordination',
      'Operations',
      'Data management',
      'Financial reporting',
      'Logistics',
      'Communication',
    ],
  },
  {
    role: 'NSS Volunteer',
    org: 'National Service Scheme (NSS) · Presidency University',
    period: 'Oct 2024 – Jan 2025',
    location: 'Bengaluru, Karnataka',
    summary:
      'Participated in community service initiatives and university-organised NSS activities, supporting social outreach, environmental awareness and event operations.',
    points: [
      'Participated in 15+ NSS events and community engagement activities.',
      'Supported tree plantation drives, blood donation camps and School Bell Camps.',
      'Assisted with event coordination, participant discipline, transportation and logistics.',
      'Worked with fellow volunteers and organising teams to keep events running smoothly.',
    ],
    stack: ['Teamwork', 'Communication', 'Event support', 'Community engagement', 'Logistics'],
  },
]

export const about = {
  intro:
    'I am Suraj Laxman Shanbhag. I come from Karwar, a coastal town in Karnataka, and I graduated in 2026 with a B.Tech in Computer Science and Technology from Presidency University, Bangalore.',
  paragraphs: [
    'Konkani is my mother tongue, and I also speak Kannada, Hindi, Marathi and English. Growing up between them means most of my life has been spent adjusting to whoever is in the room, which turns out to be decent training for reading instructions carefully.',
    'What I like about security is the patience it asks for: reading logs until a pattern appears, checking whether the evidence really supports the conclusion, and then writing it down so the next person can follow the same path. I would rather be slow and right than quick and vague.',
    'Alongside coursework I spent two years with the National Service Scheme at Presidency University — first as a volunteer, then leading a unit of more than eighty students through camps, community drives and a university-level youth parliament. That work is where most of my experience with people comes from.',
    'I am looking for my first security role — SOC operations, detection engineering or security research, in India or remote. This is the thing I want to get good at, and I would rather join a team that teaches than pretend to know more than I do.',
  ],
  work: [
    {
      title: 'Detection engineering',
      body: 'Writing and tuning detections in Microsoft Sentinel — KQL hunting queries, scheduled analytics rules, and the tuning work around time windows, thresholds and event grouping.',
      tools: 'Microsoft Sentinel · KQL · Azure Log Analytics · Windows event logs',
    },
    {
      title: 'Threat analysis',
      body: 'Building tools that explain themselves: email header and SPF/DKIM/DMARC analysis, URL and indicator extraction, optional reputation enrichment, and reports that state what the evidence does and does not show.',
      tools: 'FastAPI · Python · VirusTotal API · Streamlit · SQLite',
    },
    {
      title: 'Applied machine learning',
      body: 'Using ML where it genuinely helps detection — sequence models over network traffic windows, transparent rule-based scoring alongside classifiers, and a baseline reported next to every model.',
      tools: 'PyTorch · scikit-learn · Zeek flow data · Pandas',
    },
  ],
  tools: [
    'Python',
    'KQL',
    'Microsoft Sentinel',
    'Azure Log Analytics',
    'Windows event logs',
    'PowerShell',
    'FastAPI',
    'Streamlit',
    'React',
    'SQLite',
    'Git',
    'Linux',
  ],
  built: [
    {
      name: 'Microsoft Sentinel Threat Detection & Incident Investigation Lab',
      note: 'Azure SOC lab · 8 KQL queries, 3 detections, 6 case records',
      href: 'https://github.com/Sankrityayana/microsoft-sentinel-threat-detection-lab',
    },
    {
      name: 'MailTrace',
      note: 'AI-assisted email threat detection and forensic analysis',
      href: 'https://github.com/Sankrityayana/MailTrace-AI-Assisted-Email-Threat-Detection-and-Forensic-Analysis-Platform',
    },
    {
      name: 'Threat Intelligence & Phishing Investigation Workbench',
      note: 'Explainable URL signals, enrichment, investigation records',
      href: 'https://github.com/Sankrityayana/Threat-Intelligence-and-Phishing-Investigation-Workbench',
    },
    {
      name: 'AI-Based Network Attack Forecasting',
      note: 'LSTM over 60-second network-state windows, with a baseline',
      href: 'https://github.com/Sankrityayana/AI-Based-Network-Attack-Forecasting',
    },
    {
      name: 'Smart Email Sorter Extension',
      note: 'Privacy-first Manifest V3 extension, classification on-device',
      href: 'https://github.com/Sankrityayana/Smart-Email-Sorter-Extension',
    },
    {
      name: 'Adhikara RBAC',
      note: 'Multi-tenant role-based access control with audit logging',
      href: 'https://github.com/Sankrityayana/Adhikara-RBAC',
    },
  ],
  facts: [
    { label: 'Based', value: 'Karwar, Karnataka · open to remote' },
    {
      label: 'Education',
      value: 'B.Tech, Computer Science and Technology · Presidency University, Bangalore · 2026',
    },
    { label: 'Languages', value: 'Konkani (native), Kannada, Hindi, Marathi, English' },
    { label: 'Looking for', value: 'SOC, detection engineering, security research' },
    { label: 'Focus', value: 'Detection engineering, incident investigation' },
    { label: 'Leadership', value: 'NSS Unit Leader · 80+ student volunteers · 2025–2026' },
  ],
  range: {
    mastering: [
      { name: 'Detection engineering' },
      { name: 'Python' },
      { name: 'KQL / Microsoft Sentinel' },
      { name: 'Windows event analysis' },
      { name: 'Incident investigation' },
      { name: 'Alert triage' },
      { name: 'Team leadership' },
      { name: 'Event coordination' },
    ],
    touched: [
      { name: 'Rust' },
      { name: 'Go' },
      { name: 'eBPF' },
      { name: 'Kubernetes' },
      { name: 'Terraform' },
      { name: 'Reverse engineering' },
      { name: 'PyTorch' },
      { name: 'React' },
    ],
  },
}

export const colophon = {
  updated: 'Last updated 2 December 2026',
  type: 'Set in Instrument Serif, Schibsted Grotesk and IBM Plex Mono.',
  build: 'Built with React and Vite.',
  privacy: 'No cookies, no analytics, no third-party fonts.',
  note: 'One project documented in detail. Others are in progress and will be added as they are ready.',
}
