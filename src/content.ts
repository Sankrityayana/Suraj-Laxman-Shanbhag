export const profile = {
  name: 'Suraj Laxman Shanbhag',
  role: 'Security engineer',
  email: 'shanbhagsuraj@outlook.com',
  location: 'India, Remote',
  status: 'Open to opportunities',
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
    { when: 'Dec', what: 'One Attack Family — SOC alert-budget analysis' },
    { when: 'Nov', what: 'Microsoft Sentinel detection lab' },
    { when: 'Oct', what: 'Threat intelligence and phishing workbench' },
    { when: 'Sep', what: 'MailTrace — email threat analysis' },
    { when: 'Sep', what: 'Attack forecasting with an LSTM' },
  ],
}

export type Category = 'Security' | 'Machine learning' | 'Tooling'

export type LinkType = 'github' | 'kaggle' | 'demo'

export interface ProjectLink {
  type: LinkType
  href: string
  /** Optional override for the tooltip / screen-reader label. */
  label?: string
}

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
  /** Icon links shown on the project page. */
  links?: ProjectLink[]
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
    links: [
      {
        type: 'github',
        href: 'https://github.com/Sankrityayana/microsoft-sentinel-threat-detection-lab',
      },
    ],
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
  {
    slug: 'one-attack-family',
    num: '02',
    title: 'One Attack Family — intrusion detection under a SOC alert budget',
    category: 'Machine learning',
    year: '2026',
    role: 'Analysis and modelling',
    summary:
      'A detector on 1.11M network flows that scores PR-AUC 0.998 — and catches exactly one attack family once you measure it at the number of alerts an analyst can actually read.',
    meta: [
      { label: 'Role', value: 'Analysis and modelling' },
      { label: 'Year', value: '2026' },
      { label: 'Type', value: 'Applied ML study' },
      { label: 'Status', value: 'Published' },
    ],
    figures: [
      { value: '0.998', label: 'PR-AUC on 1.11M flows' },
      { value: '3,344', label: 'Alerts read at the budget' },
      { value: '0', label: 'Of 1,624 severe attacks caught' },
      { value: '81.5%', label: 'Of the queue before ransomware' },
    ],
    overview:
      'Every detection write-up ends with a number. This one starts by asking what the number would have to be for the system to be worth running. I took 1,114,705 network flows from SUMO — five public intrusion-detection benchmarks merged into one schema — built a detector, and then measured it the way a SOC would: not at a probability threshold, but at a fixed number of alerts an analyst can actually read. The threshold turned out to be the wrong knob, and the headline score turned out to describe one attack family.',
    steps: [
      'Profiled the dataset first: 1,114,705 flows across 11 traffic features, 15 attack families and 69 fine labels, with 92.9% of rows labelled as attacks and the file grouped in class blocks rather than shuffled.',
      'Split 70/30, stratified by family and shuffled, then trained a majority-class baseline to see what accuracy alone would report: 92.9%, with 23,845 false alarms and nothing detected.',
      'Moved from a linear model to gradient-boosted trees on log-transformed features, with the protocol code one-hot encoded and a missing-value indicator added for the two rate columns that divide by flow duration.',
      'Replaced the 0.5 threshold with an alert budget: ranked every flow by attack probability and measured recall and false-positive rate at 10 to 2,000 alerts per 10,000 flows.',
      'Re-derived precision at realistic attack prevalence from the measured true- and false-positive rates, without retraining or resampling, since precision depends on how common attacks are and not only on the model.',
      'Broke the queue down by attack family and by severity, then audited the split with GroupShuffleSplit on capture session to see how much of the score came from near-duplicate flows across train and test.',
    ],
    skills: [
      'Model evaluation',
      'Imbalanced classification',
      'Base-rate analysis',
      'Leakage detection',
      'Alert triage design',
      'Gradient boosting',
      'Python',
      'scikit-learn',
      'pandas',
      'matplotlib',
      'Network flow analysis',
    ],
    outcomes: [
      'PR-AUC 0.998 and 95.4% accuracy, measured against a 92.9% majority-class baseline.',
      'At 100 alerts per 10,000 flows, all 3,344 alerts were a single family; none of the 1,624 ransomware, theft, malware and backdoor attacks reached the queue.',
      'Queue depth for half of a family: botnet 6.3%, DDoS 32.1%, ransomware 81.5% — the queue orders by abundance, not by severity.',
      'Precision at a 1% attack rate: 46.8% at 80% recall, 13.2% at 90%, 4.9% at 95%.',
      'Under a group split rather than a random one, missed attacks rose from 3,938 to 21,233 while PR-AUC moved by 0.008.',
    ],
    limitations:
      'The dataset is 92.9% attack traffic, which no real network resembles, so every precision figure is a projection rather than a measurement. CICIoT2023 supplies 81% of the rows, so this is largely an IoT-traffic model. The main analysis uses a random split; the group-split result is reported as a correction rather than as the primary analysis. There are no timestamps, so time-to-detect cannot be measured.',
    learned:
      'The number I was proudest of turned out to be the least informative thing in the notebook. PR-AUC 0.998 told me the model could rank; it did not tell me the ranking was useful, because 92.9% of the data was attack traffic and the top of the list was a single family. The habit I want to keep is asking what a metric would look like if the model were useless, before I quote it.',
    links: [
      {
        type: 'github',
        href: 'https://github.com/Sankrityayana/kaggle-one-attack-family',
      },
      {
        type: 'kaggle',
        href: 'https://www.kaggle.com/code/surajshanbhag15/pr-auc-0-998-and-it-only-detects-one-attack-family',
        label: 'Kaggle notebook — PR-AUC 0.998, and It Only Detects One Attack Family',
      },
    ],
    link: 'https://github.com/Sankrityayana/kaggle-one-attack-family',
    keywords: [
      'Model Evaluation',
      'PR-AUC',
      'Intrusion Detection',
      'Network Security',
      'SOC',
      'Alert Triage',
      'Class Imbalance',
      'Base Rate',
      'Data Leakage',
      'Machine Learning',
      'scikit-learn',
      'Network Flows',
      'Threat Detection',
    ],
  },
  {
    slug: 'rag-from-scratch',
    num: '03',
    title: 'Build Your First RAG System From Scratch',
    category: 'Machine learning',
    year: '2026',
    role: 'Sole developer',
    summary:
      'A document question-answering system built without a framework — chunking, TF-IDF, cosine search and a vector store written by hand — then evaluated on 13 questions, including the ones it is supposed to fail.',
    meta: [
      { label: 'Role', value: 'Sole developer' },
      { label: 'Year', value: '2026' },
      { label: 'Type', value: 'Retrieval system' },
      { label: 'Status', value: 'Complete' },
    ],
    figures: [
      { value: '10/10', label: 'hit@4 at rank 1' },
      { value: '2/2', label: 'Unanswerable questions refused' },
      { value: '87', label: 'Tests, 100% branch coverage' },
      { value: '700', label: 'Characters per chunk, measured' },
    ],
    overview:
      'Retrieval-augmented generation frameworks hide the parts that decide whether the answers are any good: how the text is cut up, how similarity is scored, and what happens when the corpus does not contain the answer at all. I built each stage myself — loader, chunker, TF-IDF vectorizer, cosine vector store, extractive generator — so I could explain every number, and then wrote an evaluation before tuning any of it. The system runs on numpy alone.',
    steps: [
      'Wrote a loader that reads markdown and plain text, rejects binary and oversized files, resolves every path so a symlink cannot escape the documents folder, and strips control and zero-width characters before anything reaches the index.',
      'Built a paragraph-first chunker: split on blank lines, fall back to sentence boundaries, hard-split text that has no punctuation at all, carry whole sentences into the next chunk as overlap, and stream paragraphs so a large document never holds every unit in memory.',
      'Implemented TF-IDF from scratch — tokenising, stopwords with an exemption for KQL operators that read as English function words, document frequency, smoothed idf, sublinear term frequency, and L2 normalisation so a dot product is already a cosine.',
      'Wrote a vector store that keeps the matrix, the chunk metadata and the vocabulary together, so a question is always scored against the vocabulary the corpus was built with rather than a silently different one.',
      'Added extractive answer generation that selects sentences from the retrieved passages and cites the chunk each came from, plus a coverage check that refuses questions the corpus does not answer instead of answering them anyway.',
      'Built a 13-question evaluation covering retrieval, refusal on two unanswerable questions, and one paraphrase deliberately included to fail, then used it to choose the chunk size instead of picking one that sounded reasonable.',
    ],
    skills: [
      'Python',
      'NumPy',
      'TF-IDF',
      'Information retrieval',
      'Retrieval evaluation',
      'pytest',
      'Chunking strategy',
      'Vector search',
    ],
    outcomes: [
      'hit@4 10/10 on the answerable questions, every one at rank 1; refusals 2/2 correct; 13/13 questions behave as designed.',
      'Chunk-size sweep at 400, 700 and 1,200 characters: 400 and 700 tie at 10/10 and 2/2, while 1,200 breaks refusal (0/2) because larger chunks contain more of the question\'s words. 700 kept.',
      '87 tests and 100% branch coverage on the core modules, with a memory regression test that fails if paragraphs are materialised again (5.5 MB to 0.4 MB on a 2.5 MB document).',
      'A heading leaked into answers through the chunk overlap while every test passed; found by reading the CLI output, then fixed with a test on both sides.',
      'The refusal threshold came from measurement, not a guess: answerable questions score 0.57 to 1.00 on idf-weighted coverage, unanswerable ones 0.40.',
    ],
    limitations:
      'TF-IDF matches words, not meaning: "how do I stop an intrusion spreading" does not find "containment", and the evaluation records that as an expected miss rather than hiding it. Answers are selected sentences, not written prose. No PDF support. Sentence splitting assumes Latin punctuation, so Devanagari and CJK documents chunk at character offsets. The refusal threshold is calibrated at 700-character chunks, so changing the chunk size means re-measuring it.',
    learned:
      'Two things I would not have predicted. Chunk size is not a matter of taste: 400 and 700 characters performed identically while 1,200 quietly broke refusal behaviour, which no amount of reading about chunking would have told me. And a green test suite does not mean correct output — the answers contained raw markdown headings for several commits while every test passed, because the tests checked structure and I had not read what a user actually sees.',
    links: [
      {
        type: 'github',
        href: 'https://github.com/Sankrityayana/rag-from-scratch',
      },
    ],
    link: 'https://github.com/Sankrityayana/rag-from-scratch',
    keywords: [
      'RAG',
      'Retrieval Augmented Generation',
      'Information Retrieval',
      'TF-IDF',
      'Cosine Similarity',
      'Vector Search',
      'Chunking',
      'Evaluation',
      'Python',
      'NumPy',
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
  results?: string[]
}

export const papers: Paper[] = [
  {
    title:
      'PIB Multilingual Video Platform: AI-Driven Automated Press Release to Video Generation System',
    authors:
      'Aryan Mishra, Dr. Srabana Pramanik, Chitrangi Bhatnagar, Suraj Laxman Shanbhag',
    venue:
      'ICETEMS 2026 — 3rd International Conference on Emerging Trends in Engineering and Medical Sciences',
    year: '2026',
    status: 'Published',
    results: [
      'Reported in the paper: 85% faster workflow',
      'Reported in the paper: 4.2 MOS voice rating',
      'Verified output in 14 Indian languages',
    ],
    abstract:
      'Government press releases are text-only, which leaves out multilingual, low-literacy and accessibility-first audiences. This paper describes a fully offline pipeline that turns a PIB release into a multilingual video brief: document processing tuned to the release format, hybrid summarisation into a conversational script, persona-based speech synthesis, and timeline-synchronised rendering. Nothing calls an external API, so there is no recurring cost and no data leaves the machine. Reported results: production workflow time 85% shorter, voice clarity 4.2 MOS on human rating, and verified output in 14 Indian languages.',
  },
]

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
    'I am a co-author on a paper published at ICETEMS 2026 — PIB Multilingual Video Platform: AI-Driven Automated Press Release to Video Generation System — which built a fully offline pipeline that turns government press releases into multilingual video briefs across 14 Indian languages. No external APIs, so no recurring cost and nothing leaving the machine.',
    'What I like about security is the patience it asks for: reading logs until a pattern appears, checking whether the evidence really supports the conclusion, and then writing it down so the next person can follow the same path. I would rather be slow and right than quick and vague.',
    'Konkani is my mother tongue, and I also speak Kannada, Hindi, Marathi and English. That matters more than it sounds: a lot of the material a security team has to read, and a lot of the people it has to explain itself to, do not arrive in English first.',
    'Alongside coursework I spent two years with the National Service Scheme at Presidency University — first as a volunteer, then leading a unit of more than eighty students through camps, community drives and a university-level youth parliament.',
    'I am looking for a security analyst or detection engineering role in India or remote, starting immediately. This is the thing I want to get good at, and I want a team that reviews my work properly rather than one that leaves me alone with it.',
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
      name: 'One Attack Family',
      note: 'Intrusion detection on 1.11M flows · PR-AUC 0.998, one attack family caught',
      href: 'https://github.com/Sankrityayana/kaggle-one-attack-family',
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
    { label: 'Open to', value: 'Opportunities across security, detection and applied ML' },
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
  updated: 'Last updated 9 December 2026',
  type: 'Set in Instrument Serif, Schibsted Grotesk and IBM Plex Mono.',
  build: 'Built with React and Vite.',
  privacy: 'No cookies, no analytics, no third-party fonts.',
  note: 'Three projects documented in detail. Others are in progress and will be added as they are ready.',
}

export interface Post {
  slug: string
  title: string
  date: string
  readingTime: string
  summary: string
  tags: string[]
  body: string[]
}

export const posts: Post[] = [
  {
    slug: 'documenting-the-analyst-decision',
    title: 'Document the analyst decision, not just the alert',
    date: '2026-12-07',
    readingTime: '4 min read',
    summary:
      'An alert says something fired. A case record says what the evidence supported, what it did not, and what a person decided to do about it. Only the second one is useful six weeks later.',
    tags: ['Detection engineering', 'SOC'],
    body: [
      'Most detection write-ups stop at the query. Here is the rule, here is the threshold, here is the screenshot of it firing. That is the easy half, and it is the half that ages badly. Six weeks later nobody can tell you whether the alert was a true positive, whether it was closed as benign, or whether it was closed because someone was busy.',
      'The Sentinel lab I built has eight KQL hunting queries, three scheduled detections and six case records. The counts are not the point. The point is that every one of those six cases ends with a written decision: what fired, what the surrounding events showed, what I could not establish from the telemetry available, and what I did next. Where the evidence was ambiguous, the record says so rather than rounding it to a confident answer.',
      'Writing the decision down changes the detection itself. A rule that produces three alerts a week and no actionable decisions is noise, and you only find that out when you force yourself to write what an analyst would do with each one. Two of my scheduled detections were retuned after the case records showed they were firing on activity the environment does anyway — local group enumeration during software installs was the clearest example.',
      'The same discipline applies to tooling. MailTrace and the phishing workbench both end in a report that states what the evidence supports and what it does not: an SPF failure is a fact about a sending domain, not proof of who sent the mail or why. A tool that blurs that line is worse than no tool, because it hands an analyst a conclusion they did not earn.',
      'If you are building a detection portfolio, the queries are the cheap part. The case records are what an interviewer can actually probe, because they show judgment under incomplete information — which is the whole job.',
    ],
  },
]
