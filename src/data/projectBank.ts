// src/data/projectBank.ts
// Complete project bank with ATS data from ProjectBank_ATS_Strategy.md (v3 repo-verified)

export type ProjectDomain =
  | 'full-stack'
  | 'backend'
  | 'frontend'
  | 'ai-ml'
  | 'nlp'
  | 'computer-vision'
  | 'data-engineering'
  | 'robotics'
  | 'mobile'
  | 'iot'
  | 'research';

export interface ProjectBankEntry {
  id: string;
  title: string;
  stack: string;
  date: string;
  githubUrl: string;
  bullets: string[];
  atsKeywords: string[];
  priorityTier: 1 | 2 | 3;
  roleFit: string[];
  swapRecommendation: string;
  status: 'active' | 'swap';
  domain: ProjectDomain[];
}

export const PROJECT_BANK: ProjectBankEntry[] = [
  // ── ACTIVE TRIO (Full Stack / SWE) ──────────────────────────
  {
    id: 'medsentry',
    title: 'MedSentry: AI-Assisted Medication & Antibiotic-Stewardship App',
    stack: 'React Native (Expo), TypeScript, Supabase (PostgreSQL, Edge Functions), Gemini API, ML Kit, GitHub Actions',
    date: 'Jul 2026 -- Oct 2026',
    githubUrl: 'https://github.com/Subhash-777/MedSentry',
    bullets: [
      'Architected a mobile healthcare platform (21 screens) on Supabase PostgreSQL: 19 migrations, 20 tables and 52 Row-Level Security policy statements isolating caregiver/family data; Edge Functions power the AI router and admin API.',
      'Built a hybrid prescription-OCR pipeline (on-device ML Kit + Gemini vision fallback) with \\texttt{pg\\_trgm} fuzzy drug matching; gated by GitHub Actions CI, a 44-case clinical-safety evaluation suite and 12 test/verification scripts.',
    ],
    atsKeywords: [
      'React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'Row-Level Security',
      'Edge Functions', 'pg_trgm', 'OCR', 'Gemini', 'GitHub Actions', 'clinical-safety evaluation',
      'full-stack', 'mobile development', 'REST API',
    ],
    priorityTier: 1,
    roleFit: ['Full Stack Developer', 'Mobile Engineer', 'AI/ML Engineer', 'SWE Intern'],
    swapRecommendation: 'Active Anchor #1. Keep in resume for all Full Stack, Mobile, and AI integration roles.',
    status: 'active',
    domain: ['mobile', 'full-stack', 'ai-ml'],
  },
  {
    id: 'luxudies',
    title: 'LUXUDIES: Luxury Jewellery E-Commerce Platform',
    stack: 'Next.js 16, TypeScript, Tailwind CSS v4, Supabase (PostgreSQL, Auth, Storage), Paytm, Zustand, Framer Motion',
    date: 'Jun 2026 -- Oct 2026',
    githubUrl: 'https://github.com/Subhash-777/luxudies',
    bullets: [
      'Built a full-stack storefront on Next.js 16 (App Router) and Supabase: catalogue, cart/wishlist (Zustand), checkout, order tracking and an admin panel (products, orders, customers, banners) over 15 tables with 37 RLS policies.',
      'Implemented email/password, phone-OTP and Google OAuth sign-in and a Paytm payment flow through server-side initiate/callback API routes; delivered a mobile-first, Framer Motion UI.',
    ],
    atsKeywords: [
      'Next.js', 'App Router', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL',
      'Row-Level Security', 'OAuth', 'phone OTP', 'payment gateway', 'Zustand',
      'admin dashboard', 'e-commerce', 'full-stack', 'Framer Motion',
    ],
    priorityTier: 1,
    roleFit: ['Full Stack Developer', 'Frontend Engineer', 'SWE Intern', 'Product Engineer'],
    swapRecommendation: 'Active Anchor #2. Core production e-commerce platform demonstrating real client delivery.',
    status: 'active',
    domain: ['full-stack', 'frontend'],
  },
  {
    id: 'skylark-bi-agent',
    title: 'Skylark BI Agent: LLM Tool-Calling Analytics over monday.com',
    stack: 'Next.js 14, TypeScript, Gemini 2.5 Flash, Supabase PostgreSQL, monday.com GraphQL API, Recharts, Vercel Cron',
    date: 'Aug 2026',
    githubUrl: 'https://github.com/Subhash-777/skylark-bi-agent',
    bullets: [
      'Built an LLM tool-calling BI agent (Gemini 2.5 Flash, 4 tools) that answers founder-level questions by generating parameterized SQL over a Postgres mirror instead of prompt-stuffing raw data; results render as interactive Recharts charts.',
      'Engineered a monday.com GraphQL$\\to$Supabase sync on a 30-minute Vercel Cron with data-quality handling (phantom header rows, typo normalisation, multi-select tokenisation), per-column coverage tracking and a PDF/Markdown executive digest.',
    ],
    atsKeywords: [
      'LLM tool calling', 'function calling', 'text-to-SQL', 'Gemini', 'Next.js',
      'TypeScript', 'Supabase', 'PostgreSQL', 'GraphQL', 'ETL / sync pipeline',
      'cron', 'data quality', 'Recharts', 'Vercel', 'AI Agents',
    ],
    priorityTier: 1,
    roleFit: ['Full Stack Developer', 'Backend Engineer', 'AI/ML Engineer', 'Data Engineer'],
    swapRecommendation: 'Active Anchor #3. Strong AI-agent signal combining text-to-SQL with live GraphQL ETL.',
    status: 'active',
    domain: ['ai-ml', 'full-stack', 'backend'],
  },

  // ── REPO-VERIFIED SWAPS (Full Stack & Backend) ──────────────
  {
    id: 'insicle',
    title: 'Insicle: High-Performance Architectural Product Platform',
    stack: 'React, Vite (SSR Pre-rendering), TypeScript, Tailwind CSS, Zod, GitHub Actions CI',
    date: 'Oct 2026 -- Nov 2026',
    githubUrl: 'https://github.com/Subhash-777/Insicle',
    bullets: [
      'Engineered a commercial architectural catalogue and quotation platform using React, Vite SSR pre-rendering, and TypeScript, structured with modular domain layouts and Zod schema validation.',
      'Enforced engineering quality via GitHub Actions CI running automated typecheck, linting, and a full WCAG accessibility audit to guarantee high-contrast readability and keyboard navigation.',
    ],
    atsKeywords: [
      'React', 'Vite', 'SSR Pre-rendering', 'TypeScript', 'Zod', 'Tailwind CSS',
      'GitHub Actions', 'CI/CD', 'WCAG Accessibility', 'Frontend Architecture', 'full-stack',
    ],
    priorityTier: 1,
    roleFit: ['Frontend Engineer', 'Full Stack Developer', 'Client SaaS Engineer'],
    swapRecommendation: 'Swap into active slot for Frontend-heavy or client-facing product roles.',
    status: 'swap',
    domain: ['frontend', 'full-stack'],
  },
  {
    id: 'async-ride-boost',
    title: 'Async Ride Boost: Scalable Ride-Hailing Backend',
    stack: 'Node.js, Express.js, MySQL (Connection Pooling), Socket.IO, JWT, Docker Compose, Nginx',
    date: 'Sep 2025 -- Oct 2025',
    githubUrl: 'https://github.com/Subhash-777/async-ride-boost',
    bullets: [
      'Engineered a ride-hailing dispatch backend with Node.js/Express, MySQL connection pooling, and Socket.IO real-time location streaming with JWT-authenticated rider/driver sessions.',
      'Containerized services with Docker Compose behind an Nginx reverse proxy; benchmarked trip request handling under simulated concurrent load, improving throughput from 2.34 to 6.78 req/s.',
    ],
    atsKeywords: [
      'Node.js', 'Express.js', 'MySQL', 'Connection Pooling', 'Socket.IO',
      'WebSockets', 'JWT', 'Docker Compose', 'Nginx', 'Benchmarking', 'Throughput',
      'REST API', 'backend systems', 'high-concurrency',
    ],
    priorityTier: 1,
    roleFit: ['Backend Engineer', 'Distributed Systems', 'SWE Intern (Platform)'],
    swapRecommendation: 'Use when applying for backend-heavy or high-concurrency systems roles.',
    status: 'swap',
    domain: ['backend'],
  },
  {
    id: 'jobhunt',
    title: 'JobHunt: Multi-Tier Automated Job Aggregation Pipeline',
    stack: 'Next.js, TypeScript, Supabase (PostgreSQL), GitHub Actions Cron, Playwright, Cheerio',
    date: 'Jul 2026',
    githubUrl: 'https://github.com/Subhash-777/JobHunt',
    bullets: [
      'Architected an automated multi-portal job aggregation engine on Next.js and Supabase PostgreSQL with automated schema migrations and deduping constraints.',
      'Implemented scheduled scraping pipelines via 3-tier GitHub Actions cron workflows using Playwright and Cheerio, capturing and parsing unstructured job postings into structured listings.',
    ],
    atsKeywords: [
      'Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Playwright', 'Cheerio',
      'GitHub Actions Cron', 'Web Scraping', 'ETL Pipeline', 'automation',
    ],
    priorityTier: 2,
    roleFit: ['Full Stack Developer', 'Data Engineer', 'Automation Engineer'],
    swapRecommendation: 'Great swap for data engineering or web scraping/automation roles.',
    status: 'swap',
    domain: ['full-stack', 'data-engineering'],
  },
  {
    id: 'focus-flow-ai',
    title: 'Focus Flow AI: Local LLM Productivity Intelligence Platform',
    stack: 'Next.js 16, TypeScript, FastAPI, Ollama (qwen2.5:3b-instruct), Firebase Auth, REST APIs',
    date: 'Jan 2026',
    githubUrl: 'https://github.com/Subhash-777/Focus_Flow_AI',
    bullets: [
      'Developed a full-stack task intelligence system integrating Google Calendar and Gmail via OAuth 2.0 with a FastAPI backend coordinating local LLM inference via Ollama (\\texttt{qwen2.5:3b-instruct}).',
      'Built a Next.js 16 dashboard with Firebase Authentication, parsing unread email threads and scheduled calendar blocks into structured cognitive load scores.',
    ],
    atsKeywords: [
      'Next.js 16', 'FastAPI', 'Ollama', 'qwen2.5', 'Local LLM', 'Firebase Auth',
      'OAuth 2.0', 'REST API', 'Productivity AI', 'TypeScript', 'full-stack',
    ],
    priorityTier: 2,
    roleFit: ['Full Stack Developer', 'AI Integration Engineer', 'Product Engineer'],
    swapRecommendation: 'Verified swap for AI integration and local LLM tooling roles.',
    status: 'swap',
    domain: ['full-stack', 'ai-ml'],
  },
  {
    id: 'smart-city-traffic',
    title: 'Smart-City Real-Time Traffic Analytics Pipeline',
    stack: 'Apache Kafka, Apache Spark (Structured Streaming, MLlib), MongoDB, Python, Streamlit',
    date: 'Apr 2026',
    githubUrl: 'https://github.com/Subhash-777/Smart-City-Real-Time-Traffic-Analytics',
    bullets: [
      'Engineered a real-time streaming pipeline ingesting synthetic multi-sensor telemetry (5 simulated sensors) via Apache Kafka into Spark Structured Streaming.',
      'Trained a 3-class traffic congestion model using Spark MLlib with persistence to MongoDB; served real-time analytical telemetry to a Streamlit monitoring dashboard.',
    ],
    atsKeywords: [
      'Apache Kafka', 'Apache Spark', 'Structured Streaming', 'Spark MLlib',
      'MongoDB', 'Streamlit', 'IoT Simulation', 'Real-Time Analytics', 'Python',
      'streaming pipeline', 'data engineering',
    ],
    priorityTier: 2,
    roleFit: ['Data Engineer', 'Backend Engineer', 'Distributed Systems'],
    swapRecommendation: 'Swap into active slot for Data Engineering and stream processing roles.',
    status: 'swap',
    domain: ['data-engineering', 'backend'],
  },
  {
    id: 'ecommerce-compliance',
    title: 'E-Commerce Legal Metrology Compliance Checker',
    stack: 'React, TypeScript, Node.js, Express.js, MySQL, Python, Flask, Tesseract OCR',
    date: 'Sep 2025',
    githubUrl: 'https://github.com/Subhash-777/E-Commerce-Legal-Metrology-Compliance',
    bullets: [
      'Built a full-stack regulatory compliance checker with a React/TypeScript interface and Express.js/MySQL backend to validate product packaging against 6 statutory Legal Metrology rules.',
      'Integrated an asynchronous Flask microservice running Tesseract OCR for text extraction from packaging imagery; generated downloadable compliance audit logs in CSV format.',
    ],
    atsKeywords: [
      'React', 'TypeScript', 'Express.js', 'MySQL', 'Flask', 'Tesseract OCR',
      'Regulatory Compliance', 'CSV Export', 'Node.js', 'full-stack', 'REST API',
    ],
    priorityTier: 3,
    roleFit: ['Full Stack Developer', 'Backend Engineer'],
    swapRecommendation: 'Use when regulatory compliance or full-stack OCR tooling is requested.',
    status: 'swap',
    domain: ['full-stack', 'backend'],
  },

  // ── REPO-VERIFIED SWAPS (AI / CV / NLP / Research) ──────────
  {
    id: 'rgb-thermal-detection',
    title: 'RGB-Thermal Pedestrian Detection with Cross-Modal Fusion',
    stack: 'PyTorch, Swin Transformer, ResNet50, Feature Pyramid Networks (FPN), KAIST Benchmark',
    date: 'Apr 2026',
    githubUrl: 'https://github.com/Subhash-777/RGB-Thermal-Pedestrian-Detection',
    bullets: [
      'Engineered a multispectral pedestrian detection architecture on the KAIST benchmark using dual-stream Swin-T and ResNet50 backbones with Hierarchical Cross-Modal Dual Guidance (HCDG).',
      'Evaluated Log-Average Miss Rate (LAMR) across illumination regimes, achieving 27.1\\% MR\\_night with HCDG compared to 32.2\\% and 37.3\\% comparative fusion baselines.',
    ],
    atsKeywords: [
      'Computer Vision', 'Multispectral Fusion', 'PyTorch', 'Swin Transformer',
      'ResNet50', 'FPN', 'KAIST Benchmark', 'LAMR', 'Pedestrian Detection', 'deep learning',
    ],
    priorityTier: 1,
    roleFit: ['Computer Vision Engineer', 'ML Research Intern', 'Autonomous Systems Engineer'],
    swapRecommendation: 'Essential anchor for all Computer Vision, Autonomous Systems, and Perception roles.',
    status: 'swap',
    domain: ['computer-vision', 'research'],
  },
  {
    id: 'lyasc',
    title: 'LyASC: Lyapunov-Based Adversarial Stability Classifier',
    stack: 'PyTorch, PreAct-ResNet, Lyapunov Stability Theory, pytest, Adversarial Robustness',
    date: 'Sep 2026 -- Oct 2026',
    githubUrl: 'https://github.com/Subhash-777/LyASC',
    bullets: [
      'Implemented a Lyapunov-based neural network stability evaluation framework on PreAct-ResNet backbones in PyTorch to certify robustness against adversarial perturbations.',
      'Architected a rigorous verification suite consisting of 51 unit and integration test functions using pytest, validating dynamical energy functions and gradient boundary constraints.',
    ],
    atsKeywords: [
      'PyTorch', 'Adversarial Robustness', 'Lyapunov Stability', 'PreAct-ResNet',
      'pytest', 'Mathematical Verification', 'Deep Learning', 'research',
    ],
    priorityTier: 1,
    roleFit: ['ML Research Intern', 'AI/ML Engineer', 'Robotics / Control Engineer'],
    swapRecommendation: 'Top research project demonstrating theoretical mathematical rigour and unit test coverage.',
    status: 'swap',
    domain: ['ai-ml', 'research'],
  },
  {
    id: 'meld-dmc-fusion',
    title: 'MELD-DMC Fusion: Trimodal Conversational Emotion Recognition',
    stack: 'PyTorch, RoBERTa, WavLM, EfficientNet-B4, MLflow, DVC, MELD Dataset',
    date: 'Mar 2026 -- Apr 2026',
    githubUrl: 'https://github.com/Subhash-777/MELD-DMC-Fusion',
    bullets: [
      'Engineered a trimodal conversational emotion recognition network fusing RoBERTa (text), WavLM (audio), and EfficientNet-B4 (visual) embeddings across a 5-turn dialogue context on MELD.',
      'Instrumented experiment tracking and model lineage with MLflow and DVC, achieving a validation weighted F1 score of 0.625 across 7 conversational emotion classes.',
    ],
    atsKeywords: [
      'NLP', 'Speech Processing', 'Computer Vision', 'Multimodal Fusion', 'RoBERTa',
      'WavLM', 'EfficientNet', 'MELD', 'MLflow', 'DVC', 'PyTorch', 'deep learning',
    ],
    priorityTier: 1,
    roleFit: ['NLP Engineer', 'ML Engineer', 'Conversational AI Intern'],
    swapRecommendation: 'Top project for NLP, speech, and multimodal conversational AI applications.',
    status: 'swap',
    domain: ['nlp', 'ai-ml'],
  },
  {
    id: 'hsi-fm-detection',
    title: 'HSI-FM Detection: Lightweight Hyperspectral Contaminant Classifier',
    stack: 'PyTorch, Hyperspectral Imaging, Spectral Attention, pytest, Model Optimization',
    date: 'Apr 2026',
    githubUrl: 'https://github.com/Subhash-777/HSI-FM-Detection',
    bullets: [
      'Developed LiteNet, a compact 0.85M-parameter hyperspectral neural network utilizing spectral attention blocks to detect sub-millimeter foreign material contaminants.',
      'Demonstrated validation metrics of 0.861 F1-score, 0.756 IoU, and 0.967 AUC-ROC; established test reliability with a committed suite of 97 automated pytest functions.',
    ],
    atsKeywords: [
      'Hyperspectral Imaging', 'PyTorch', 'LiteNet', 'Spectral Attention', 'pytest',
      'Model Optimization', 'Quality Inspection', 'computer vision',
    ],
    priorityTier: 2,
    roleFit: ['Computer Vision Engineer', 'ML Engineer (Industrial AI)'],
    swapRecommendation: 'Use for industrial computer vision, edge ML, and quality inspection roles.',
    status: 'swap',
    domain: ['computer-vision', 'ai-ml'],
  },
  {
    id: 'fedpatterns-med',
    title: 'FedPatterns-Med: Privacy-Preserving Federated Medical Learning',
    stack: 'Flower (flwr), Opacus (Differential Privacy), PyTorch, Docker Compose',
    date: 'Jun 2026',
    githubUrl: 'https://github.com/Subhash-777/fedpatterns-med',
    bullets: [
      'Engineered a multi-client federated learning testbed for medical imaging using the Flower framework, coordinating distributed model training across heterogeneous local partitions.',
      'Integrated DP-SGD via PyTorch Opacus to guarantee differential privacy during client parameter updates; containerized the distributed cluster via Docker Compose.',
    ],
    atsKeywords: [
      'Federated Learning', 'Flower (flwr)', 'Differential Privacy', 'Opacus',
      'PyTorch', 'Docker Compose', 'Medical AI', 'Distributed ML',
    ],
    priorityTier: 2,
    roleFit: ['ML Research Intern', 'Distributed Systems', 'Healthcare AI Engineer'],
    swapRecommendation: 'Strong specialized signal for privacy-preserving AI and healthcare research.',
    status: 'swap',
    domain: ['ai-ml', 'research'],
  },
  {
    id: 'indian-artwork-classifier',
    title: 'Indian Artwork Style Classifier with Feature Interpretability',
    stack: 'PyTorch, EfficientNet-B0, ResNet50, Grad-CAM, Transfer Learning, scikit-learn',
    date: 'Sep 2025 -- Dec 2025',
    githubUrl: 'https://github.com/Subhash-777/Indian-Art-Work-Classifier',
    bullets: [
      'Trained a 30-class fine-grained traditional Indian art style classifier fine-tuning EfficientNet-B0 and ResNet50 on a curated multi-region artwork dataset.',
      'Achieved 98.1\\% test accuracy, 0.973 macro-F1, and 0.981 Cohen\'s kappa ($\\kappa$); applied Grad-CAM activation heatmaps to interpret style-discriminative visual stroke patterns.',
    ],
    atsKeywords: [
      'Computer Vision', 'Fine-Grained Classification', 'PyTorch', 'EfficientNet',
      'ResNet50', 'Grad-CAM', 'Model Interpretability', 'transfer learning',
    ],
    priorityTier: 2,
    roleFit: ['Computer Vision Engineer', 'ML Engineer'],
    swapRecommendation: 'Compelling project for computer vision, classification, and visual interpretability.',
    status: 'swap',
    domain: ['computer-vision', 'ai-ml'],
  },
  {
    id: 'emotion-aware-va',
    title: 'Emotion-Aware Real-Time Voice Assistance Service',
    stack: 'FastAPI, WebSockets, React, faster-whisper, scikit-learn (SVC-RBF), Librosa',
    date: 'Apr 2026',
    githubUrl: 'https://github.com/Subhash-777/Emotion-Aware-Voice-Assistant',
    bullets: [
      'Built a real-time voice streaming service with a React UI and FastAPI WebSocket backend, integrating faster-whisper for speech-to-text transcription.',
      'Extracted 294-dimensional acoustic feature vectors using Librosa to train an SVC-RBF 3-zone emotional arousal classifier, achieving 66.9\\% test accuracy (vs 51.5\\% majority baseline on 1,772 test samples).',
    ],
    atsKeywords: [
      'FastAPI', 'WebSockets', 'React', 'faster-whisper', 'Librosa',
      'scikit-learn', 'Acoustic Feature Extraction', 'Speech Emotion Recognition', 'real-time inference',
    ],
    priorityTier: 2,
    roleFit: ['NLP Engineer', 'Speech AI Engineer', 'Full Stack Developer'],
    swapRecommendation: 'Pair with MELD-DMC for speech and conversational AI roles.',
    status: 'swap',
    domain: ['nlp', 'full-stack'],
  },
  {
    id: 'scan-scavvy',
    title: 'ScanScavvy: Cross-Platform Barcode Intelligence App',
    stack: 'React Native (Expo), Node.js, Express.js, JavaScript, REST APIs, Web Speech API (TTS)',
    date: 'Jun -- Jul 2025',
    githubUrl: 'https://github.com/Subhash-777/ScanScavvy',
    bullets: [
      'Engineered a cross-platform barcode scanning application in React Native for the Walmart Spark Hackathon; built an Express REST API integrating product databases to serve nutritional data and expiry validation.',
      'Implemented an accessibility-first UI architecture with WCAG-compliant high-contrast components and Web Speech API text-to-speech integration for real-time auditory feedback.',
    ],
    atsKeywords: [
      'React Native', 'Expo', 'Node.js', 'Express.js', 'REST API',
      'cross-platform', 'mobile development', 'accessibility', 'WCAG', 'hackathon',
    ],
    priorityTier: 2,
    roleFit: ['Mobile Engineer', 'Full Stack Developer', 'Frontend Engineer'],
    swapRecommendation: 'Swap into active resume for mobile or accessibility-focused engineering roles.',
    status: 'swap',
    domain: ['mobile', 'full-stack'],
  },
  {
    id: 'memory-augmented-localization',
    title: 'Memory-Augmented Attention Particle Localization (MAAPL)',
    stack: 'Python, PyTorch, RNN, Memory Networks, ROS 2, LiDAR, IMU, Sensor Fusion',
    date: 'Oct 2025',
    githubUrl: 'https://github.com/Subhash-777/Memory-Augmented-Attention-Particle-Localization',
    bullets: [
      'Developed a memory-augmented particle filtering model for robotic localization in GPS-denied environments, integrating episodic memory modules with cross-attention state estimation.',
      'Engineered a modular ROS 2 sensor fusion node incorporating Sinkhorn optimal transport resampling for robust LiDAR and IMU telemetry alignment.',
    ],
    atsKeywords: [
      'robot localization', 'ROS 2', 'sensor fusion', 'memory networks',
      'PyTorch', 'LiDAR', 'IMU', 'state estimation', 'robotics',
    ],
    priorityTier: 2,
    roleFit: ['Robotics Engineer', 'Autonomous Systems Engineer'],
    swapRecommendation: 'Key project for Robotics, ROS 2, and autonomous vehicles applications.',
    status: 'swap',
    domain: ['robotics', 'research'],
  },
  {
    id: 'robot-fault-detection',
    title: 'Robot Fault Detection via Motion Transfer Learning',
    stack: 'Python, Keras, TensorFlow, LSTM, Time-Series Analysis, Anomaly Detection',
    date: 'Apr -- Aug 2025',
    githubUrl: 'https://github.com/Subhash-777/Cross-Domain-transfer-learning-from-Human-Motion-to-Detect-Fault-in-Robot-Actuators',
    bullets: [
      'Engineered a cross-domain transfer learning pipeline utilizing LSTM residual networks to transfer learned dynamical representations from human motion capture to robotic actuator fault detection.',
      'Implemented multivariate sliding-window feature extraction on sensor streams to isolate anomalous kinematic deviations prior to mechanical failure.',
    ],
    atsKeywords: [
      'anomaly detection', 'fault detection', 'time-series analysis',
      'transfer learning', 'LSTM', 'robotics', 'sensor telemetry',
    ],
    priorityTier: 2,
    roleFit: ['Robotics Engineer', 'Industrial AI Engineer', 'ML Engineer'],
    swapRecommendation: 'Use when applying for robotics reliability and predictive maintenance roles.',
    status: 'swap',
    domain: ['robotics', 'ai-ml'],
  },
  {
    id: 'glacier-movement-prediction',
    title: 'Glacier Movement Prediction & GLOF Risk Segmentation',
    stack: 'Python, PyTorch, TimeSformer, 3D-CNN, Remote Sensing, Sentinel-2, MODIS',
    date: 'Jul -- Oct 2025',
    githubUrl: 'https://github.com/Subhash-777/Glacier_Movement_Prediction',
    bullets: [
      'Constructed a spatiotemporal deep learning architecture combining TimeSformer attention and 3D-CNNs for glacial-lake extent segmentation and Glacial Lake Outburst Flood (GLOF) risk modeling.',
      'Processed multi-temporal Sentinel-2 and MODIS multispectral satellite imagery across Himalayan glacial regions with band-ratio normalization.',
    ],
    atsKeywords: [
      'remote sensing', 'geospatial AI', 'Sentinel-2', 'MODIS', 'TimeSformer',
      '3D-CNN', 'PyTorch', 'satellite imagery', 'climate AI',
    ],
    priorityTier: 3,
    roleFit: ['Geospatial AI Engineer', 'ML Research Intern', 'Climate Tech'],
    swapRecommendation: 'Niche swap for geospatial AI, climate tech, and satellite remote sensing.',
    status: 'swap',
    domain: ['research', 'computer-vision'],
  },
];

export const ROLE_COMBINATIONS: Record<string, [string, string, string]> = {
  'Full Stack Developer':           ['medsentry', 'luxudies', 'skylark-bi-agent'],
  'Full Stack (Current Live)':      ['medsentry', 'luxudies', 'skylark-bi-agent'],
  'Backend Engineer':               ['skylark-bi-agent', 'async-ride-boost', 'smart-city-traffic'],
  'Frontend Engineer':              ['luxudies', 'insicle', 'medsentry'],
  'Data Engineer':                  ['smart-city-traffic', 'skylark-bi-agent', 'jobhunt'],
  'AI/ML Engineer':                 ['skylark-bi-agent', 'medsentry', 'meld-dmc-fusion'],
  'NLP / LLM Engineer':             ['skylark-bi-agent', 'meld-dmc-fusion', 'emotion-aware-va'],
  'Computer Vision Engineer':       ['rgb-thermal-detection', 'hsi-fm-detection', 'indian-artwork-classifier'],
  'Robotics / Autonomous Systems':  ['rgb-thermal-detection', 'memory-augmented-localization', 'robot-fault-detection'],
  'Research Internship':            ['rgb-thermal-detection', 'lyasc', 'meld-dmc-fusion'],
  'Mobile / Cross-Platform':        ['medsentry', 'scan-scavvy', 'luxudies'],
  'SaaS / Product Startup':         ['luxudies', 'medsentry', 'insicle'],
  'General / Cold Apply':           ['medsentry', 'luxudies', 'skylark-bi-agent'],
};

export const ROLE_FILENAMES: Record<string, string> = {
  'Full Stack Developer':           'SubhashR_FullStack_SWE_2026.pdf',
  'Full Stack (Current Live)':      'SubhashR_FullStack_SWE_2026.pdf',
  'Backend Engineer':               'SubhashR_Backend_Engineer_2026.pdf',
  'Frontend Engineer':              'SubhashR_Frontend_Engineer_2026.pdf',
  'AI/ML Engineer':                 'SubhashR_ML_Engineer_2026.pdf',
  'NLP / LLM Engineer':             'SubhashR_NLP_Engineer_2026.pdf',
  'Computer Vision Engineer':       'SubhashR_CV_Engineer_2026.pdf',
  'Robotics / Autonomous Systems':  'SubhashR_Robotics_Engineer_2026.pdf',
  'Research Internship':            'SubhashR_Research_Intern_2026.pdf',
  'Data Engineer':                  'SubhashR_DataEngineer_2026.pdf',
  'Mobile / Cross-Platform':        'SubhashR_Mobile_Engineer_2026.pdf',
  'SaaS / Product Startup':         'SubhashR_SaaS_SWE_2026.pdf',
  'General / Cold Apply':           'SubhashR_Software_Engineer_2026.pdf',
};

export const ROLE_TITLES: Record<string, string> = {
  'Full Stack Developer':           'Full Stack Developer · Mobile Systems · AI Agents · Published IEEE Researcher',
  'Full Stack (Current Live)':      'Full Stack Developer · Mobile Systems · AI Agents · Published IEEE Researcher',
  'Backend Engineer':               'Backend Engineer · PostgreSQL · Real-Time Systems · Published IEEE Researcher',
  'Frontend Engineer':              'Frontend Engineer · Next.js 16 · React Native · Full Stack Capable · Published IEEE Researcher',
  'Data Engineer':                  'Data Engineer · Apache Kafka · Spark · Supabase PostgreSQL · Published IEEE Researcher',
  'AI/ML Engineer':                 'AI/ML Engineer · LLM Tool-Calling · Multimodal Perception · Published IEEE Researcher',
  'NLP / LLM Engineer':             'NLP & AI Engineer · Gemini Tool-Calling · Conversational AI · Published IEEE Researcher',
  'Computer Vision Engineer':       'Computer Vision Engineer · PyTorch · Multispectral Fusion · Published IEEE Researcher',
  'Robotics / Autonomous Systems':  'Robotics Engineer · ROS 2 · Sensor Fusion · Autonomous Perception · Published IEEE Researcher',
  'Research Internship':            'ML Research Engineer · Computer Vision · Adversarial Robustness · 2× IEEE Author',
  'Mobile / Cross-Platform':        'Mobile & Full Stack Developer · React Native (Expo) · Supabase · Published IEEE Researcher',
  'SaaS / Product Startup':         'Full Stack Developer · SaaS Architecture · AI Integration · Published IEEE Researcher',
  'General / Cold Apply':           'Software Engineer · Full Stack · AI Integration · Published IEEE Researcher',
};

export const DOMAIN_LABELS: Record<ProjectDomain, string> = {
  'full-stack': 'Full Stack',
  'backend': 'Backend',
  'frontend': 'Frontend',
  'ai-ml': 'AI/ML',
  'nlp': 'NLP',
  'computer-vision': 'Computer Vision',
  'data-engineering': 'Data Engineering',
  'robotics': 'Robotics',
  'mobile': 'Mobile',
  'iot': 'IoT',
  'research': 'Research',
};
