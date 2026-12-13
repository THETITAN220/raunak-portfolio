export const handles = {
  github: 'THETITAN220',
  leetcode: 'raunistotle',
  codeforces: 'raunistotle',
}

export const links = {
  email: 'mailto:raunakrose15@gmail.com',
  github: 'https://github.com/THETITAN220',
  linkedin: 'https://www.linkedin.com/in/raunak-rose-50053924a/',
  leetcode: 'https://leetcode.com/u/raunistotle/',
  codeforces: 'https://codeforces.com/profile/raunistotle',
}

export const profile = {
  name: 'Raunak Rose',
  role: 'Software Developer',
  location: 'Bengaluru, India',
  email: 'raunakrose15@gmail.com',
  phone: '+91 8073034877',
  availability: 'Open to SWE, Backend & AI Engineering Internships',
  tagline:
    'I engineer event-driven distributed systems, graph & telemetry pipelines, and production AI search backends.',
  summary:
    'Computer Science undergrad (9.10 CGPA) with internship experience optimizing enterprise semantic search across 50,000+ documents at Kroolo, plus hands-on systems work spanning Go microservices, Neo4j fraud graphs, and x86_64 Assembly.',
}

export const highlights = [
  { label: 'Internship', value: 'Kroolo (AI & Fullstack)', detail: 'Semantic search over 50k+ docs' },
  { label: 'Education', value: 'B.E. CSE · 9.10 CGPA', detail: 'DSATM Bengaluru · Class of 2027' },
  { label: 'Hackathons', value: '2× Finalist / Winner', detail: '1st Runner Up · Top 50 / 2,500' },
  { label: 'Core Focus', value: 'Backend, AI & Systems', detail: 'Go · Java · Python · TypeScript' },
]

export const sections = [
  { id: 'hero', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'proof', label: 'Competitive & Awards' },
  { id: 'contact', label: 'Contact & Resume' },
]

export const projectCategories = ['All', 'Distributed & Backend', 'AI & Security', 'Systems']

export const projects = [
  {
    slug: 'sentinelgraph',
    title: 'SentinelGraph',
    subtitle: 'Distributed Graph-Based Fraud Detection Platform',
    category: 'Distributed & Backend',
    highlight: 'Multi-hop Neo4j + DLQ fault tolerance',
    blurb:
      'Event-driven fraud detection platform processing financial transactions asynchronously across multi-hop Neo4j graphs.',
    github: 'https://github.com/THETITAN220?tab=repositories',
    githubLabel: 'View GitHub',
    demo: '',
    images: [],
    stack: ['Java 21', 'Spring Boot', 'Apache Kafka', 'Neo4j', 'PostgreSQL', 'Redis', 'Docker', 'React.js'],
    points: [
      'Designed an event-driven fraud detection platform to process financial transactions asynchronously.',
      'Modeled interconnected accounts, transactions, devices, and IP addresses in Neo4j for multi-hop graph traversal to identify suspicious transaction networks.',
      'Implemented graph-based fraud detection rules, risk scoring, and explainable alerts using Cypher queries and relationship analysis.',
      'Integrated PostgreSQL and Redis for transactional persistence, event deduplication, and low-latency risk lookups.',
      'Built fault-tolerant event processing with idempotent consumers, retry mechanisms, and Dead Letter Queues.',
    ],
  },
  {
    slug: 'sentryweb',
    title: 'SentryWeb',
    subtitle: 'Browser Security Copilot',
    category: 'AI & Security',
    highlight: 'Sandboxed Chromium + local AI models',
    blurb:
      'AI-powered browser security copilot combining container sandboxing and telemetry analysis to detect web threats in real time.',
    github: 'https://github.com/THETITAN220/sentryWeb',
    githubLabel: 'Source Repo',
    demo: '',
    images: [],
    stack: ['React', 'Go', 'Docker', 'Chromium', 'Bash'],
    points: [
      'Designed an AI-powered browser security copilot that detects and analyzes web threats in real time.',
      'Combined browser instrumentation, local AI models, containerized sandboxing, and telemetry analysis to detect prompt injections, malicious scripts, and suspicious network activity.',
      'Built a Go orchestration layer managing headless Chromium instances inside isolated Docker containers.',
    ],
  },
  {
    slug: 'geostream',
    title: 'GeoStream',
    subtitle: 'Distributed IoT Telemetry & Anomaly Detection Platform',
    category: 'Distributed & Backend',
    highlight: '1,000+ devices · Kafka + gRPC + Go',
    blurb:
      'Fault-tolerant microservices system streaming and analyzing real-time telemetry across 1,000+ IoT device nodes.',
    github: 'https://github.com/THETITAN220?tab=repositories',
    githubLabel: 'View GitHub',
    demo: '',
    images: [],
    stack: ['Go', 'Apache Kafka', 'gRPC', 'Redis', 'PostgreSQL', 'React', 'Docker', 'AWS'],
    points: [
      'Designed a distributed microservices system for real-time telemetry processing of 1,000+ devices using Kafka, Redis, and gRPC, ensuring fault tolerance and scalability.',
      'Developed the backend in Go to handle hot telemetry streaming from Redis alongside PostgreSQL for cold storage.',
      'Used Apache Kafka to manage multiple clusters of data source nodes streaming concurrently in real time.',
    ],
  },
  {
    slug: 'plutus-2',
    title: 'Plutus 2.0',
    subtitle: 'Smart Ethereum Wallet & Agentic AI',
    category: 'AI & Security',
    highlight: '1st Runner Up · HaccVerse ’25',
    blurb:
      'AI-powered Ethereum wallet executing secure multi-wallet transactions via natural language and Indic voice/text commands.',
    github: 'https://github.com/THETITAN220?tab=repositories',
    githubLabel: 'View GitHub',
    demo: '',
    images: [],
    stack: ['TypeScript', 'Ethers.js', 'Gemini 2.0 Flash', 'Sarvam API', 'MongoDB'],
    points: [
      'Built an AI-powered system for secure blockchain transactions, implementing intent classification, automated execution workflows, and multi-wallet integration.',
      'Integrated Sarvam API to support multiple Indic languages across both audio and text inputs.',
      'Used Gemini 2.0 Flash LLM to perform intent classification and agentic tool calling for on-chain execution.',
    ],
  },
  {
    slug: 'go-http-rfc',
    title: 'HTTP/1.1 Protocol from Scratch',
    subtitle: 'RFC-Compliant HTTP Server over Raw TCP in Go',
    category: 'Systems',
    highlight: 'Raw TCP · RFC 9110 Semantics',
    blurb:
      'Custom HTTP protocol parser and server written from the ground up over raw TCP sockets in Go referencing RFC 9110.',
    github: 'https://github.com/THETITAN220?tab=repositories',
    githubLabel: 'View GitHub',
    demo: '',
    images: [],
    stack: ['Go', 'TCP Sockets', 'RFC 9110', 'HTTP/1.1'],
    points: [
      'Developed the HTTP protocol from scratch in Go over raw TCP sockets without standard-library HTTP abstractions.',
      'Implemented request line parsing, header framing, response serialization, and connection handling referencing RFC 9110 and RFC 9112.',
    ],
  },
  {
    slug: 'x86-64-bootloader',
    title: 'x86_64 2-Stage Bootloader',
    subtitle: 'Bare-Metal Assembly Bootloader for Custom Kernel',
    category: 'Systems',
    highlight: 'x86_64 Assembly · Bare Metal',
    blurb:
      'Two-stage x86_64 bootloader written in Assembly to initialize hardware state and boot a custom kernel.',
    github: 'https://github.com/THETITAN220?tab=repositories',
    githubLabel: 'View GitHub',
    demo: '',
    images: [],
    stack: ['x86_64 Assembly', 'OSDev', 'Bootloader', 'Linux'],
    points: [
      'Built a two-stage x86_64 bootloader in Assembly responsible for loading kernel sectors from disk.',
      'Handled low-level CPU mode transitions and memory initialization to transfer control cleanly to a custom kernel.',
    ],
  },
]

export const experience = [
  {
    role: 'AI & Fullstack Developer Intern',
    org: 'Kroolo',
    when: 'July 2025 – August 2025',
    where: 'Bengaluru, Karnataka',
    points: [
      'Designed and developed Kroolo Enterprise Search to implement semantic search across integrated platforms including Dropbox, Google Drive, and Slack via Pipedream Connect.',
      'Optimized search and retrieval algorithms over 50,000+ documents, improving query performance and ensuring scalable, low-latency retrieval.',
      'Built backend services for Kroolo Meeting Assistant (pre- and post-meeting analysis), handling blob file storage on AWS S3 and integrating LLMs to generate automated action items from transcripts.',
    ],
    stack: ['TypeScript', 'Python', 'FastAPI', 'Next.js', 'Vite', 'Astra DB', 'AWS S3', 'AWS EC2'],
  },
]

export const education = {
  institution: 'Dayananda Sagar Academy of Technology and Management (DSATM)',
  degree: 'Bachelor of Engineering in Computer Science & Engineering',
  when: 'September 2023 – May 2027',
  where: 'Bengaluru, Karnataka',
  cgpa: '9.10 / 10.0',
}

export const skills = {
  Languages: ['C++', 'Go', 'Python', 'Java', 'TypeScript', 'SQL', 'Rust', 'Assembly', 'Bash'],
  'CS Core': ['Data Structures & Algorithms', 'OOP', 'Distributed Systems', 'System Design', 'Operating Systems'],
  'AI & Search': ['NLP', 'Semantic Search', 'RAG', 'Vector Search', 'Intent Classification', 'LLMs', 'AI Agents', 'MCP Servers'],
  'Web & Frameworks': ['React.js', 'Next.js', 'Node.js', 'Express.js', 'FastAPI', 'Spring Boot', 'Flask', 'Django'],
  'Databases & Messaging': ['PostgreSQL', 'Neo4j', 'Redis', 'MongoDB', 'Astra DB', 'MySQL', 'DynamoDB', 'Supabase', 'Firebase', 'Apache Kafka'],
  'Cloud & DevOps': ['AWS (EC2, S3, Lambda)', 'Docker', 'CI/CD', 'Cloudflare', 'Vercel', 'Prometheus', 'Grafana', 'Linux', 'Git', 'Neovim'],
}

export const hackathons = [
  {
    name: 'HaccVerse ’25 · 30-Hour Hackathon',
    result: 'First Runner Up',
    detail: 'Built Plutus 2.0, an Agentic AI performing Ethereum transactions via natural language audio or text.',
  },
  {
    name: 'The Great Bengaluru Hackathon ’25 · 24-Hour Hackathon',
    result: 'Top 50 out of 2,500',
    detail: 'Built an AI loan advisory and financial guidance chatbot powered by RAG architecture and vector DB semantic search.',
  },
]

export const posts = []
