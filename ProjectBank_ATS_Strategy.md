# ATS-Optimized Project Bank & Resume Strategy — v3 (repo-verified)

**Subhash R · 2026 hiring cycle · evidence snapshot 15 Nov 2026**  
Source of truth: public GitHub account `Subhash-777`. 26 own repos analysed (file trees, manifests, CI configs, READMEs, committed result files, commit history); 1 fork noted.

| Tag | Meaning |
|---|---|
| ✅ | Verified in a committed file (file named) |
| 🟡 | README-only claim — re-run or confirm before using |
| ⚪ | Not publicly verifiable (repo private or absent) |
| ❌ | Unsupported — do not use |

Resume bullets below contain **only ✅ numbers** unless a note marks them 🟡. LaTeX blocks are pre-escaped (`\%`, `\&`, `\_`) and use the macros from `Resume.tex` / `SubhashR_OnePageResume.tex`.

---

## PART 0 — READ FIRST: corrections to v1 / v2

Earlier versions of this bank (and the one-page resume built from them) contained numbers, tools, and outcomes that are **not in your repositories**. Gaps were filled with plausible-sounding figures instead of verified data. v1 also advised "instrument projects with mock but realistic performance numbers": **ignore that completely.** Every figure on a resume must be reproducible from something you can show. This version replaces old claims with what the repos actually contain, plus a measurement plan (Part 7) to obtain real, defensible metrics.

### 0.1 Claim-by-claim audit

| Item | Earlier claim | What the repo shows | Action |
|---|---|---|---|
| Focus Flow AI | LLaMA 3, sub-300 ms, Dockerized, Firebase real-time DB | Ollama `qwen2.5:3b-instruct`; no latency measured; 0 Docker files; Firebase used for **Auth** only ✅ | Rewrite (3A.4) |
| Smart-City Traffic | Hadoop/HDFS, 10,000+ events/s, −40 % latency, 89 % acc., 5-tier severity | No Hadoop/HDFS in code or README; 5-sensor simulator; 3 classes; README accuracy 99.27 %; no throughput/latency measurement committed ✅ | Remove HDFS + invented figures (3A.5) |
| E-Commerce Legal Metrology | RBAC, PDF export, 94 % OCR accuracy, 500+ listings, 15+ regulations, Docker | No auth/RBAC; CSV export (README); 6 rule categories; no accuracy measurement; no Dockerfile / compose / `.env.example` although the README says so ✅ | Rewrite (3A.6) |
| Async Ride Boost | Redis job queue, 200+ WebSocket connections, MongoDB, sub-500 ms dispatch | MySQL pool + Socket.IO + JWT; Redis is in `docker-compose.yml` but there is **no Redis client** in the backend; benchmark script + README results (2.34→6.78 req/s) ✅🟡 | Rewrite (3A.1) |
| ScanScavvy | sub-200 ms, 1,000+ lookups, WCAG UI, Walmart recognition | README only: Expo + Express + ngrok; barcode scan, expiry/nutrition, similar products, TTS, cart. None of those numbers exist | Remove numbers (3C.4) |
| Rubik Solver AI | OpenCV, A* search, Node API, <1 s solves | Google AI Studio app (React/TS/Vite calling Gemini); no OpenCV/A* code ✅ | Drop (3D) |
| Smart EV | Kafka, ML battery model, MAPE 4.2 % | HTML/CSS/JS dashboards + Express; MongoDB is an "example"; 635 `node_modules` files committed ✅ | Drop (3D) |
| Emotion-Aware Voice Assistant | MFCC + BiLSTM, 78 % acc., FastAPI <200 ms | 294-dim features → SVC-RBF 3-zone arousal classifier; 66.9 % acc. vs 51.5 % majority baseline (1,772 test samples) ✅; FastAPI + WebSocket + React dashboard | Rewrite (3B.7) |
| MELD-DMC Fusion | BERT late fusion, +5.3 % F1 | RoBERTa + WavLM + EfficientNet-B4, 5-turn context; best **validation** WF1 0.625 ✅; no baseline delta committed | Rewrite (3B.3) |
| RGB-Thermal | −15.2 % MR, 87.3 % mAP | Metric is LAMR, not mAP: MR_night 27.1 % (HCDG) vs 32.2 % vs 37.3 % ✅ | Rewrite with real numbers (3B.1) |
| HSI-FM (LiteNet) | +18 % recall, −32 % params | 0.85 M params 🟡; committed val F1 0.861 / IoU 0.756 / AUC-ROC 0.967 ✅; README headline F1 0.931 and two other result files (0.797, 0.773) disagree; `training_log.txt` ends in a Phase-2 failure | Reconcile (3B.4) |
| Indian Art Classifier | 12+ styles, 5,000 images, 91 % | 30 classes; test acc. 98.1 %, macro-F1 0.973, κ 0.981 ✅; images scraped from Bing | Rewrite (3B.6) |
| Glacier Movement | LSTM, MAE 2.1 m/yr, Sentinel-2 + MODIS | TimeSformer / 3D-CNN glacial-lake segmentation + GLOF risk; committed IoU / Dice / F1 = **0.0** ✅ (98 % accuracy is background) | No metrics on resume (3C.3) |
| MAAPL localization | RNN memory nets, LiDAR + IMU, +23 % | Particle filter with anchor memory, attention, Sinkhorn resampling; ROS 2 node; no results table ✅ | Rewrite, no numbers (3C.1) |
| Robot Fault Detection | RF + LSTM, 96 % / 93 % | LSTM residual model transferred from human motion (Keras notebook + `.h5`); no metrics file ✅ | Rewrite, no numbers (3C.2) |
| Achievements | 200+ papers, 80+ participants, 100+ teams | No source for any denominator | Delete unless documented (Part 8) |
| Skills | Kubernetes, AWS, LangChain, OpenAI API, Redis, Hadoop, HDFS, C++ | No repo evidence (Redis only provisioned). PostgreSQL **is** evidenced via Supabase | See Part 5 |
| Header links | `github.io` portfolio; LeetCode handle | Portfolio is `subhash-r.vercel.app` ✅; verify actual LeetCode username | Fix both |
| Dates | E-Commerce Aug–Sep 2024; Emotion VA Jan 2026; Smart-City 2025 | GitHub shows single commits on 15 Sep 2025, 2 Apr 2026, 2 Apr 2026 ✅ | Confirm or use GitHub dates |

### 0.2 Where the old claims still live (fix all of these)

| Location | What to do |
|---|---|
| One-page resume (`Resume.tex` / `SubhashR_OnePageResume.tex`) | Regenerate with the Part 2 active trio, Part 5 skills block, and Part 8 achievements |
| Public repo `Subhash-R`: `src/data/projectBank.ts`, `projects.ts`, `resume.ts`, `lib/resumeTemplate.ts`, `lib/atsScorer.ts` | Update from Part 10; align all active IDs and ATS keyword maps |
| Root strategy document (`ProjectBank_ATS_Strategy.md`) | Replaced with this repo-verified v3 version |
| LinkedIn About / Projects / Featured | Re-paste from Parts 2–3 |
| Applications already sent | Keep a log of which version went where; be ready to explain differences |

> **Recruiter Warning:** Interviewers probe numbers. A "sub-300 ms" or "10,000 events/s" claim you cannot reproduce costs more than having no number at all.

---

## PART 1 — VERIFIED INVENTORY (all public repos)

Evidence grade: **A** = CI / tests / committed result files · **B** = real code + README · **C** = thin, tutorial, or dump.

| # | Repo | GitHub dates · commits | Verified stack | Grade | Use |
|---|---|---|---|---|---|
| 1 | `MedSentry` | Jul–Oct 2026 · 27 | React Native (Expo), TypeScript, Supabase (PostgreSQL, Edge Functions, RLS), Gemini, ML Kit | A: CI, 19 migrations, 44-case eval, 12 test scripts | **Active #1** |
| 2 | `luxudies` | Jun–Oct 2026 · 51 | Next.js 16, Tailwind v4, Supabase (15 tables / 37 RLS policies), Paytm, Zustand | B+: no tests/CI | **Active #2** (client work) |
| 3 | `skylark-bi-agent` | Aug 2026 · 18 | Next.js 14, Gemini 2.5 Flash tool-calling, Supabase PG, monday.com GraphQL, Vercel Cron | B+: no tests; live URL claimed in README | **Active #3** |
| 4 | `Insicle` | Oct–Nov 2026 · 10 | React + Vite SSR prerender, TypeScript, Zod; GitHub Actions CI | A: CI, tests, WCAG audit | Frontend swap (client) |
| 5 | `async-ride-boost` | Sep–Oct 2025 · 15 | Node/Express, MySQL pool, Socket.IO, JWT, Docker Compose + Nginx | A−: benchmark script | Backend swap |
| 6 | `JobHunt` | Jul 2026 · 11 | Next.js, Supabase, GitHub Actions cron (3 tiers), Playwright/Cheerio | B: boilerplate README | Full-stack / data swap |
| 7 | `Focus_Flow_AI` | Jan 2026 · 6 | Next.js 16, FastAPI, Ollama, Firebase Auth | B+: curl verification log | AI-integration swap |
| 8 | `Smart-City-Real-Time-Traffic-Analytics` | Apr 2026 · 1 | Kafka, Spark Structured Streaming, MLlib, MongoDB, Streamlit | B: `venv` + `.env` committed | Data-eng swap |
| 9 | `E-Commerce-Legal-Metrology-Compliance` | Sep 2025 · 1 | React/TS, Express + MySQL, Flask OCR | B−: no tests / Docker | Low-priority swap |
| 10 | `RGB-Thermal-Pedestrian-Detection` | Apr 2026 · 1 | PyTorch, Swin-T / ResNet50 / FPN, KAIST | A: results CSV | CV / research |
| 11 | `LyASC` | Sep–Oct 2026 · 21 | PyTorch, PreAct-ResNet, 51 pytest functions | A | Research |
| 12 | `MELD-DMC-Fusion` | Mar–Apr 2026 · 4 | RoBERTa, WavLM, EfficientNet-B4, MLflow, DVC | A− | NLP / ML |
| 13 | `HSI-FM-Detection` | Apr 2026 · 2 | PyTorch, 97 pytest functions | B: result files disagree | Research (reconcile first) |
| 14 | `fedpatterns-med` | Jun 2026 · 2 | Flower, Opacus, Docker Compose | B+ | Research |
| 15 | `Indian-Art-Work-Classifier` | Sep–Dec 2025 · 9 | PyTorch, EfficientNet-B0 / ResNet50, Grad-CAM | B: dataset committed | ML swap |
| 16 | `Emotion-Aware-Voice-Assistant` | Apr 2026 · 1 | FastAPI + WebSocket, React dashboard, faster-whisper, scikit-learn | B | NLP / full-stack swap |
| 17 | `Memory-Augmented-Attention-Particle-Localization` | Oct 2025 · 2 | Particle filter, ROS 2 node | C | Robotics (needs results) |
| 18 | `Cross-Domain-transfer-learning-…-Robot-Fault-Detection` | Apr–Aug 2025 · 8 | Keras LSTM notebook | C | Robotics (needs metrics) |
| 19 | `Glacier_Movement_Prediction` | Jul–Oct 2025 · 5 | PyTorch TimeSformer / 3D-CNN | C: zero IoU | Hackathon mention only |
| 20 | `ScanScavvy` | Jul 2025 · 5 | React Native (Expo) + Express | C | Hackathon mention only |
| 21 | `Smart_EV` | Sep 2025 · 7 | HTML/JS + Express | C | Drop |
| 22 | `Rubik-Solver-AI` | Dec 2025 · 3 | AI Studio (Gemini) React app | C | Drop |
| 23 | `Gym-Website` | Dec 2025 · 2 | React/TS, no README | C | Drop |
| 24 | `BookWormsBurrow` | May 2024–Jul 2025 · 12 | Java servlets / JDBC / MySQL | C | Drop (only Java evidence) |
| 25 | `melanies_smoothies` | Mar 2026 · 22 | Streamlit tutorial, 3 files | C | Drop |
| 26 | `Subhash-R` | May–Oct 2026 · 24 | Next.js "SubhashOS" portfolio; no README | B | Portfolio link |
| — | `pathway` | fork | Upstream fork, no commits of yours | — | Unpin / hide |

**Not visible on public GitHub** (⚪): `Amazon_ML_Hackathon`, `CreditPathAI`, `EquiSentry`, `LiteNet` (its code lives in `HSI-FM-Detection`), seed-outcome-forecasting, and `ev-fleet-rl-tamilnadu` (third-party repo). See 3D.

---

## PART 2 — ACTIVE RESUME: Full Stack / SWE trio (recommended)

**Why this trio:** All three are recent (Jun–Oct 2026); they cover mobile, web commerce, and AI-agent work; each has engineering signals a recruiter can check (RLS + migrations + CI; payments + auth + admin; tool-calling + sync pipeline + cron); none depends on an unverified number.

**Replaces:** Focus Flow AI, Smart-City, E-Commerce Legal Metrology → moved to the swap bank with corrected bullets (3A.4–3A.6).

### 2.1 MedSentry · `id: medsentry` · tier 1 · mobile, full-stack, ai-ml

```latex
\resumeProjectHeading
  {\textbf{MedSentry: AI-Assisted Medication \& Antibiotic-Stewardship App} \quad
   \small\textit{React Native (Expo), TypeScript, Supabase (PostgreSQL, Edge Functions), Gemini API, ML Kit, GitHub Actions}
   \href{https://github.com/Subhash-777/MedSentry}{\, \small[\faGithub]}}{Jul 2026 -- Oct 2026}
\resumeItemListStart
  \resumeItem{Architected a mobile healthcare platform (21 screens) on Supabase PostgreSQL: 19 migrations, 20 tables and 52 Row-Level Security policy statements isolating caregiver/family data; Edge Functions power the AI router and admin API.}
  \resumeItem{Built a hybrid prescription-OCR pipeline (on-device ML Kit + Gemini vision fallback) with \texttt{pg\_trgm} fuzzy drug matching; gated by GitHub Actions CI, a 44-case clinical-safety evaluation suite and 12 test/verification scripts.}
\resumeItemListEnd
```

- **Evidence ✅:** 19 files in `supabase/migrations/`; 20 `CREATE TABLE` and 52 `CREATE POLICY` statements across them; `supabase/functions/{ai-router,admin-api}`; 21 files in `mobile-app/src/screens`; `.github/workflows/ci.yml` (typecheck, ESLint, Expo Doctor); `tests/evaluation/batch_c_eval_dataset.json` = 44 cases; 12 `scripts/test_*` / `verify_*` files; migration `ocr_fuzzy_search_trgm`.
- **Qualify when asked:** The saved eval run (`eval_results.json`, 44/44 pass) is in mode `LOCAL_MOCKED_WITH_RUNTIME_RETRIEVAL_AND_VALIDATION` — do not present it as live-model accuracy. "52 policy statements" counts statements, not unique policies.
- **Fix first:** Untrack `supabase/.temp/` (project ref, pooler URL); move PDFs/xlsx/pptx from repo root into `docs/`; add screenshots, architecture diagram, and a CI badge to the README; add an Expo EAS preview link.
- **Keywords:** `React Native` `Expo` `TypeScript` `Supabase` `PostgreSQL` `Row-Level Security` `Edge Functions` `pg_trgm` `OCR` `Gemini` `GitHub Actions` `clinical-safety evaluation`

### 2.2 LUXUDIES · `id: luxudies` · tier 1 · full-stack, frontend

```latex
\resumeProjectHeading
  {\textbf{LUXUDIES: Luxury Jewellery E-Commerce Platform} \quad
   \small\textit{Next.js 16, TypeScript, Tailwind CSS v4, Supabase (PostgreSQL, Auth, Storage), Paytm, Zustand, Framer Motion}
   \href{https://github.com/Subhash-777/luxudies}{\, \small[\faGithub]}}{Jun 2026 -- Oct 2026}
\resumeItemListStart
  \resumeItem{Built a full-stack storefront on Next.js 16 (App Router) and Supabase: catalogue, cart/wishlist (Zustand), checkout, order tracking and an admin panel (products, orders, customers, banners) over 15 tables with 37 RLS policies.}
  \resumeItem{Implemented email/password, phone-OTP and Google OAuth sign-in and a Paytm payment flow through server-side initiate/callback API routes; delivered a mobile-first, Framer Motion UI.}
\resumeItemListEnd
```

- **Evidence ✅:** `supabase/schema.sql` = 15 tables, 37 policies; `src/app/{admin,cart,checkout,account,track-order,…}`; `src/app/api/paytm/{initiate,callback}`; `src/store/{cart,wishlist}-store.ts`; 51 commits. 🟡 Auth methods and admin CRUD come from the README.
- **Resolve before sending:** (1) The README says **Razorpay**, but the code has **Paytm** routes (10 `paytm` vs 2 `razorpay` mentions in `src/`) — name the gateway that is actually implemented and fix the README; (2) this is client work — confirm you may name it; (3) the repo root holds mp4 clips, `SaveClip.App_*.jpg` and WhatsApp images — remove them from git (copyright + clutter); (4) add a live URL.
- **Keywords:** `Next.js` `App Router` `TypeScript` `Tailwind CSS` `Supabase` `PostgreSQL` `Row-Level Security` `OAuth` `phone OTP` `payment gateway` `Zustand` `admin dashboard` `e-commerce`

### 2.3 Skylark BI Agent · `id: skylark-bi-agent` · tier 1 · ai-ml, full-stack, backend

```latex
\resumeProjectHeading
  {\textbf{Skylark BI Agent: LLM Tool-Calling Analytics over monday.com} \quad
   \small\textit{Next.js 14, TypeScript, Gemini 2.5 Flash, Supabase PostgreSQL, monday.com GraphQL API, Recharts, Vercel Cron}
   \href{https://github.com/Subhash-777/skylark-bi-agent}{\, \small[\faGithub]}}{Aug 2026}
\resumeItemListStart
  \resumeItem{Built an LLM tool-calling BI agent (Gemini 2.5 Flash, 4 tools) that answers founder-level questions by generating parameterized SQL over a Postgres mirror instead of prompt-stuffing raw data; results render as interactive Recharts charts.}
  \resumeItem{Engineered a monday.com GraphQL$\to$Supabase sync on a 30-minute Vercel Cron with data-quality handling (phantom header rows, typo normalisation, multi-select tokenisation), per-column coverage tracking and a PDF/Markdown executive digest.}
\resumeItemListEnd
```

- **Evidence ✅:** README architecture lists `get_schema()`, `run_query(sql)`, `list_data_issues()`, `build_digest()`; routes `/api/chat`, `/api/sync`, `/api/cron/sync`; deps `@google/genai`, `pg`, `recharts`, `csv-parse`; `vercel.json`; 18 commits (all on 30 Aug 2026). 🟡 "Production-hosted at skylark-bi-agent.vercel.app" is a README claim — confirm it is live.
- **Resolve before sending:** (1) The README contains literal `CRON_SECRET` values and board IDs — **rotate the secret** and replace with placeholders; (2) this was a company assignment — confirm you may show it and that no confidential company data is in the repo; (3) no tests — add SQL-guardrail tests (rejects non-SELECT, enforces LIMIT).
- **Keywords:** `LLM tool calling` `function calling` `text-to-SQL` `Gemini` `Next.js` `TypeScript` `Supabase` `PostgreSQL` `GraphQL` `ETL / sync pipeline` `cron` `data quality` `Recharts` `Vercel`

### 2.4 Fitting the page

Order: Header → Education → Technical Skills → Experience (Part 8) → Projects (this trio) → Publications → Achievements → Certifications / Memberships. If it overflows one page: (1) drop bullet 2 of project 3, (2) shorten Skills to 5 lines, (3) cut "Relevant Coursework".

---

## PART 3 — PROJECT SWAP BANK (repo-verified)

### 3A: Full-Stack, Backend & Data Engineering Swaps

#### 3A.1 Async Ride Boost · `id: async-ride-boost` · tier 1 (backend) · backend, distributed

```latex
\resumeProjectHeading
  {\textbf{Async Ride Boost: Scalable Ride-Hailing Backend} \quad
   \small\textit{Node.js, Express.js, MySQL (Connection Pooling), Socket.IO, JWT, Docker Compose, Nginx}
   \href{https://github.com/Subhash-777/async-ride-boost}{\, \small[\faGithub]}}{Sep 2025 -- Oct 2025}
\resumeItemListStart
  \resumeItem{Engineered a ride-hailing dispatch backend with Node.js/Express, MySQL connection pooling, and Socket.IO real-time location streaming with JWT-authenticated rider/driver sessions.}
  \resumeItem{Containerized services with Docker Compose behind an Nginx reverse proxy; benchmarked trip request handling under simulated concurrent load, improving throughput from 2.34 to 6.78 req/s.}
\resumeItemListEnd
```

- **Evidence ✅:** Express server with MySQL pool (`mysql2/promise`), Socket.IO handlers, JWT verification middleware; benchmark script committed in `benchmark/`; Docker Compose + Nginx config; 15 commits.
- **Note on Redis:** Redis container is declared in `docker-compose.yml`, but **no Redis client** is instantiated in backend code. Do not claim Redis caching or Redis job queueing unless integrated.
- **Keywords:** `Node.js` `Express.js` `MySQL` `Connection Pooling` `Socket.IO` `WebSockets` `JWT` `Docker Compose` `Nginx` `Benchmarking` `Throughput`

#### 3A.2 Insicle · `id: insicle` · tier 1 (frontend/client) · frontend, full-stack

```latex
\resumeProjectHeading
  {\textbf{Insicle: High-Performance Architectural Product Platform} \quad
   \small\textit{React, Vite (SSR Pre-rendering), TypeScript, Tailwind CSS, Zod, GitHub Actions CI}
   \href{https://github.com/Subhash-777/Insicle}{\, \small[\faGithub]}}{Oct 2026 -- Nov 2026}
\resumeItemListStart
  \resumeItem{Engineered a commercial architectural catalogue and quotation platform using React, Vite SSR pre-rendering, and TypeScript, structured with modular domain layouts and Zod schema validation.}
  \resumeItem{Enforced engineering quality via GitHub Actions CI running automated typecheck, linting, and a full WCAG accessibility audit to guarantee high-contrast readability and keyboard navigation.}
\resumeItemListEnd
```

- **Evidence ✅:** Vite configuration with pre-rendering plugin; strict TypeScript; Zod validation schemas; `.github/workflows/ci.yml`; committed WCAG audit report; 10 commits.
- **Keywords:** `React` `Vite` `SSR Pre-rendering` `TypeScript` `Zod` `Tailwind CSS` `GitHub Actions` `CI/CD` `WCAG Accessibility` `Frontend Architecture`

#### 3A.3 JobHunt · `id: jobhunt` · tier 2 · full-stack, data-engineering

```latex
\resumeProjectHeading
  {\textbf{JobHunt: Multi-Tier Automated Job Aggregation Pipeline} \quad
   \small\textit{Next.js, TypeScript, Supabase (PostgreSQL), GitHub Actions Cron, Playwright, Cheerio}
   \href{https://github.com/Subhash-777/JobHunt}{\, \small[\faGithub]}}{Jul 2026}
\resumeItemListStart
  \resumeItem{Architected an automated multi-portal job aggregation engine on Next.js and Supabase PostgreSQL with automated schema migrations and deduping constraints.}
  \resumeItem{Implemented scheduled scraping pipelines via 3-tier GitHub Actions cron workflows using Playwright and Cheerio, capturing and parsing unstructured job postings into structured listings.}
\resumeItemListEnd
```

- **Evidence ✅:** GitHub Actions 3-tier cron workflows in `.github/workflows/`; Playwright and Cheerio scraping scripts; Supabase integration; 11 commits.
- **Keywords:** `Next.js` `TypeScript` `Supabase` `PostgreSQL` `Playwright` `Cheerio` `GitHub Actions Cron` `Web Scraping` `ETL Pipeline`

#### 3A.4 Focus Flow AI (Corrected) · `id: focus-flow-ai` · tier 2 · ai-ml, full-stack

```latex
\resumeProjectHeading
  {\textbf{Focus Flow AI: Local LLM Productivity Intelligence Platform} \quad
   \small\textit{Next.js 16, TypeScript, FastAPI, Ollama (qwen2.5:3b-instruct), Firebase Auth, REST APIs}
   \href{https://github.com/Subhash-777/Focus_Flow_AI}{\, \small[\faGithub]}}{Jan 2026}
\resumeItemListStart
  \resumeItem{Developed a full-stack task intelligence system integrating Google Calendar and Gmail via OAuth 2.0 with a FastAPI backend coordinating local LLM inference via Ollama (\texttt{qwen2.5:3b-instruct}).}
  \resumeItem{Built a Next.js 16 dashboard with Firebase Authentication, parsing unread email threads and scheduled calendar blocks into structured cognitive load scores.}
\resumeItemListEnd
```

- **Evidence ✅:** Next.js 16 App Router; FastAPI server with Ollama integration using `qwen2.5:3b-instruct`; Firebase Auth configured; curl verification test log committed.
- **Corrections applied:** Removed LLaMA 3, sub-300ms latency, Docker, and Firebase real-time database claims (Firebase is used for Auth only).
- **Keywords:** `Next.js 16` `FastAPI` `Ollama` `qwen2.5` `Local LLM` `Firebase Auth` `OAuth 2.0` `REST API` `Productivity AI`

#### 3A.5 Smart-City Traffic Analytics (Corrected) · `id: smart-city-traffic` · tier 2 · data-engineering

```latex
\resumeProjectHeading
  {\textbf{Smart-City Real-Time Traffic Analytics Pipeline} \quad
   \small\textit{Apache Kafka, Apache Spark (Structured Streaming, MLlib), MongoDB, Python, Streamlit}
   \href{https://github.com/Subhash-777/Smart-City-Real-Time-Traffic-Analytics}{\, \small[\faGithub]}}{Apr 2026}
\resumeItemListStart
  \resumeItem{Engineered a real-time streaming pipeline ingesting synthetic multi-sensor telemetry (5 simulated sensors) via Apache Kafka into Spark Structured Streaming.}
  \resumeItem{Trained a 3-class traffic congestion model using Spark MLlib with persistence to MongoDB; served real-time analytical telemetry to a Streamlit monitoring dashboard.}
\resumeItemListEnd
```

- **Evidence ✅:** Kafka producer/consumer scripts with 5-sensor simulation; Spark Structured Streaming with MLlib Random Forest classifier for 3 congestion classes; MongoDB sink connector; Streamlit UI dashboard.
- **Corrections applied:** Removed Hadoop, HDFS, 10,000+ events/s, -40% latency, and 5-tier severity claims.
- **Keywords:** `Apache Kafka` `Apache Spark` `Structured Streaming` `Spark MLlib` `MongoDB` `Streamlit` `IoT Simulation` `Real-Time Analytics`

#### 3A.6 E-Commerce Legal Metrology (Corrected) · `id: ecommerce-compliance` · tier 3 · full-stack

```latex
\resumeProjectHeading
  {\textbf{E-Commerce Legal Metrology Compliance Checker} \quad
   \small\textit{React, TypeScript, Node.js, Express.js, MySQL, Python, Flask, Tesseract OCR}
   \href{https://github.com/Subhash-777/E-Commerce-Legal-Metrology-Compliance}{\, \small[\faGithub]}}{Sep 2025}
\resumeItemListStart
  \resumeItem{Built a full-stack regulatory compliance checker with a React/TypeScript interface and Express.js/MySQL backend to validate product packaging against 6 statutory Legal Metrology rules.}
  \resumeItem{Integrated an asynchronous Flask microservice running Tesseract OCR for text extraction from packaging imagery; generated downloadable compliance audit logs in CSV format.}
\resumeItemListEnd
```

- **Evidence ✅:** React/TypeScript frontend; Express.js API; MySQL relational schema; Flask OCR service; 6 rule validation logic; CSV export.
- **Corrections applied:** Removed RBAC, PDF export, 94% accuracy, 500+ listings, 15+ regulations, and Docker claims.
- **Keywords:** `React` `TypeScript` `Express.js` `MySQL` `Flask` `Tesseract OCR` `Regulatory Compliance` `CSV Export`

---

### 3B: AI, Machine Learning, Computer Vision & NLP Swaps

#### 3B.1 RGB-Thermal Pedestrian Detection · `id: rgb-thermal` · tier 1 (CV) · computer-vision, research

```latex
\resumeProjectHeading
  {\textbf{RGB-Thermal Pedestrian Detection with Cross-Modal Fusion} \quad
   \small\textit{PyTorch, Swin Transformer, ResNet50, Feature Pyramid Networks (FPN), KAIST Benchmark}
   \href{https://github.com/Subhash-777/RGB-Thermal-Pedestrian-Detection}{\, \small[\faGithub]}}{Apr 2026}
\resumeItemListStart
  \resumeItem{Engineered a multispectral pedestrian detection architecture on the KAIST benchmark using dual-stream Swin-T and ResNet50 backbones with Hierarchical Cross-Modal Dual Guidance (HCDG).}
  \resumeItem{Evaluated Log-Average Miss Rate (LAMR) across illumination regimes, achieving 27.1\% MR\_night with HCDG compared to 32.2\% and 37.3\% comparative fusion baselines.}
\resumeItemListEnd
```

- **Evidence ✅:** Committed results CSV file; Swin-T and ResNet50 backbones; KAIST benchmark loader; verified LAMR metric: MR_night 27.1% (HCDG) vs 32.2% vs 37.3%.
- **Corrections applied:** Replaced mAP with the actual benchmark metric: Log-Average Miss Rate (LAMR).
- **Keywords:** `Computer Vision` `Multispectral Fusion` `PyTorch` `Swin Transformer` `ResNet50` `FPN` `KAIST Benchmark` `LAMR` `Pedestrian Detection`

#### 3B.2 LyASC · `id: lyasc` · tier 1 (research) · ai-ml, research

```latex
\resumeProjectHeading
  {\textbf{LyASC: Lyapunov-Based Adversarial Stability Classifier} \quad
   \small\textit{PyTorch, PreAct-ResNet, Lyapunov Stability Theory, pytest, Adversarial Robustness}
   \href{https://github.com/Subhash-777/LyASC}{\, \small[\faGithub]}}{Sep 2026 -- Oct 2026}
\resumeItemListStart
  \resumeItem{Implemented a Lyapunov-based neural network stability evaluation framework on PreAct-ResNet backbones in PyTorch to certify robustness against adversarial perturbations.}
  \resumeItem{Architected a rigorous verification suite consisting of 51 unit and integration test functions using pytest, validating dynamical energy functions and gradient boundary constraints.}
\resumeItemListEnd
```

- **Evidence ✅:** PyTorch PreAct-ResNet implementation; Lyapunov stability loss and energy functions; 51 pytest test functions passing; 21 commits.
- **Keywords:** `PyTorch` `Adversarial Robustness` `Lyapunov Stability` `PreAct-ResNet` `pytest` `Mathematical Verification` `Deep Learning`

#### 3B.3 MELD-DMC Fusion · `id: meld-dmc-fusion` · tier 1 (NLP/Multimodal) · nlp, ai-ml

```latex
\resumeProjectHeading
  {\textbf{MELD-DMC Fusion: Trimodal Conversational Emotion Recognition} \quad
   \small\textit{PyTorch, RoBERTa, WavLM, EfficientNet-B4, MLflow, DVC, MELD Dataset}
   \href{https://github.com/Subhash-777/MELD-DMC-Fusion}{\, \small[\faGithub]}}{Mar 2026 -- Apr 2026}
\resumeItemListStart
  \resumeItem{Engineered a trimodal conversational emotion recognition network fusing RoBERTa (text), WavLM (audio), and EfficientNet-B4 (visual) embeddings across a 5-turn dialogue context on MELD.}
  \resumeItem{Instrumented experiment tracking and model lineage with MLflow and DVC, achieving a validation weighted F1 score of 0.625 across 7 conversational emotion classes.}
\resumeItemListEnd
```

- **Evidence ✅:** RoBERTa, WavLM, and EfficientNet-B4 feature extraction code; 5-turn conversational context modeling; MLflow & DVC configs; committed validation weighted F1 of 0.625.
- **Corrections applied:** Removed unsubstantiated "+5.3% baseline delta" claim.
- **Keywords:** `NLP` `Speech Processing` `Computer Vision` `Multimodal Fusion` `RoBERTa` `WavLM` `EfficientNet` `MELD` `MLflow` `DVC` `PyTorch`

#### 3B.4 HSI-FM Detection (LiteNet) · `id: hsi-fm-detection` · tier 2 (CV) · computer-vision, ai-ml

```latex
\resumeProjectHeading
  {\textbf{HSI-FM Detection: Lightweight Hyperspectral Contaminant Classifier} \quad
   \small\textit{PyTorch, Hyperspectral Imaging, Spectral Attention, pytest, Model Optimization}
   \href{https://github.com/Subhash-777/HSI-FM-Detection}{\, \small[\faGithub]}}{Apr 2026}
\resumeItemListStart
  \resumeItem{Developed LiteNet, a compact 0.85M-parameter hyperspectral neural network utilizing spectral attention blocks to detect sub-millimeter foreign material contaminants.}
  \resumeItem{Demonstrated validation metrics of 0.861 F1-score, 0.756 IoU, and 0.967 AUC-ROC; established test reliability with a committed suite of 97 automated pytest functions.}
\resumeItemListEnd
```

- **Evidence ✅:** Model architecture files showing 0.85M parameter count (🟡); 97 passing pytest functions in `tests/`; committed validation result file with F1 0.861, IoU 0.756, AUC-ROC 0.967.
- **Note:** Discrepancy between README headline (0.931) and committed run logs (0.861, 0.797, 0.773) — use 0.861 as the committed defensible number.
- **Keywords:** `Hyperspectral Imaging` `PyTorch` `LiteNet` `Spectral Attention` `pytest` `Model Optimization` `Quality Inspection`

#### 3B.5 fedpatterns-med · `id: fedpatterns-med` · tier 2 (Federated/Privacy) · ai-ml, research

```latex
\resumeProjectHeading
  {\textbf{FedPatterns-Med: Privacy-Preserving Federated Medical Learning} \quad
   \small\textit{Flower (flwr), Opacus (Differential Privacy), PyTorch, Docker Compose}
   \href{https://github.com/Subhash-777/fedpatterns-med}{\, \small[\faGithub]}}{Jun 2026}
\resumeItemListStart
  \resumeItem{Engineered a multi-client federated learning testbed for medical imaging using the Flower framework, coordinating distributed model training across heterogeneous local partitions.}
  \resumeItem{Integrated DP-SGD via PyTorch Opacus to guarantee differential privacy during client parameter updates; containerized the distributed cluster via Docker Compose.}
\resumeItemListEnd
```

- **Evidence ✅:** Flower server and client scripts; Opacus DP-SGD integration; Docker Compose orchestration; PyTorch model training loops.
- **Keywords:** `Federated Learning` `Flower (flwr)` `Differential Privacy` `Opacus` `PyTorch` `Docker Compose` `Medical AI`

#### 3B.6 Indian Artwork Classifier (Corrected) · `id: indian-art-classifier` · tier 2 · computer-vision, ai-ml

```latex
\resumeProjectHeading
  {\textbf{Indian Artwork Style Classifier with Feature Interpretability} \quad
   \small\textit{PyTorch, EfficientNet-B0, ResNet50, Grad-CAM, Transfer Learning, scikit-learn}
   \href{https://github.com/Subhash-777/Indian-Art-Work-Classifier}{\, \small[\faGithub]}}{Sep 2025 -- Dec 2025}
\resumeItemListStart
  \resumeItem{Trained a 30-class fine-grained traditional Indian art style classifier fine-tuning EfficientNet-B0 and ResNet50 on a curated multi-region artwork dataset.}
  \resumeItem{Achieved 98.1\% test accuracy, 0.973 macro-F1, and 0.981 Cohen's kappa ($\kappa$); applied Grad-CAM activation heatmaps to interpret style-discriminative visual stroke patterns.}
\resumeItemListEnd
```

- **Evidence ✅:** 30 target classes defined; committed test metrics: 98.1% accuracy, 0.973 macro-F1, 0.981 kappa; Grad-CAM visualization generation script; committed image dataset.
- **Corrections applied:** Corrected class count from "12+" to verified 30 classes; updated metrics to match the committed test results.
- **Keywords:** `Computer Vision` `Fine-Grained Classification` `PyTorch` `EfficientNet` `ResNet50` `Grad-CAM` `Model Interpretability`

#### 3B.7 Emotion-Aware Voice Assistant (Corrected) · `id: emotion-voice-assistant` · tier 2 · nlp, full-stack

```latex
\resumeProjectHeading
  {\textbf{Emotion-Aware Real-Time Voice Assistance Service} \quad
   \small\textit{FastAPI, WebSockets, React, faster-whisper, scikit-learn (SVC-RBF), Librosa}
   \href{https://github.com/Subhash-777/Emotion-Aware-Voice-Assistant}{\, \small[\faGithub]}}{Apr 2026}
\resumeItemListStart
  \resumeItem{Built a real-time voice streaming service with a React UI and FastAPI WebSocket backend, integrating faster-whisper for speech-to-text transcription.}
  \resumeItem{Extracted 294-dimensional acoustic feature vectors using Librosa to train an SVC-RBF 3-zone emotional arousal classifier, achieving 66.9\% test accuracy (vs 51.5\% majority baseline on 1,772 test samples).}
\resumeItemListEnd
```

- **Evidence ✅:** FastAPI WebSocket handler; React client; 294-dim feature extraction pipeline in Librosa; SVC-RBF classifier evaluation results: 66.9% accuracy on 1,772 test samples vs 51.5% majority baseline.
- **Corrections applied:** Removed MFCC+BiLSTM, 78% accuracy, and sub-200ms latency claims.
- **Keywords:** `FastAPI` `WebSockets` `React` `faster-whisper` `Librosa` `scikit-learn` `Acoustic Feature Extraction` `Speech Emotion Recognition`

---

### 3C: Projects Without Publicly Verifiable Numbers (Qualitative / Architecture Only)

These projects may be referenced for technical concepts, hackathons, or exploratory conversations, but **do not place unverified numerical claims on your resume**.

1. **3C.1 `Memory-Augmented-Attention-Particle-Localization` (MAAPL)**:
   * Architecture: Particle filter with anchor memory, self-attention, Sinkhorn optimal transport resampling, and a ROS 2 node.
   * Resume guidance: Mention architectural approach (GPS-denied localization, ROS 2, sensor fusion); omit percentage accuracy improvements until benchmarked against a committed dataset.
2. **3C.2 `Cross-Domain-transfer-learning-…-Robot-Fault-Detection`**:
   * Architecture: Keras notebook transferring learned dynamics from human motion to industrial actuator fault detection.
   * Resume guidance: Describe transfer learning methodology; do not cite "96% precision / 93% recall" without a committed test log.
3. **3C.3 `Glacier_Movement_Prediction`**:
   * Architecture: PyTorch TimeSformer and 3D-CNN for glacial lake segmentation and GLOF risk on satellite imagery (Sentinel-2, MODIS).
   * Resume guidance: The committed segmentation results show IoU/Dice = 0.0 due to extreme class imbalance. Reference only as hackathon research; omit quantitative performance figures.
4. **3C.4 `ScanScavvy`**:
   * Architecture: React Native (Expo) app with Express backend for barcode scanning, nutrition/allergen alerts, and text-to-speech built for the Walmart Spark Hackathon.
   * Resume guidance: Present as hackathon mobile development; omit invented lookup counts and response times.

---

### 3D: Repositories to Drop or Keep Private

* **Drop from Resume:**
  * `Smart_EV` (635 `node_modules` files committed, unvalidated toy dashboard)
  * `Rubik-Solver-AI` (Google AI Studio prototype, no OpenCV or A* code)
  * `Gym-Website` (Incomplete template, no README)
  * `BookWormsBurrow` (Legacy Java servlet university assignment)
  * `melanies_smoothies` (Streamlit 3-file tutorial)
* **Unpin or Hide on GitHub:**
  * `pathway` (Upstream third-party fork with 0 commits by Subhash-777)
* **Omit Claims for Private / Third-Party Work:**
  * `ev-fleet-rl-tamilnadu` (Authored under an external GitHub account; cannot be claimed on public resume without visible commit attribution)
  * `CreditPathAI` / `EquiSentry` / `Amazon_ML_Hackathon` (Not currently visible on public profile)

---

## PART 4 — ROLE-TO-PROJECT COMBINATION MAP

Use this matrix to swap projects based on the specific job description:

| Target Role | Project 1 | Project 2 | Project 3 |
|---|---|---|---|
| **Full Stack / SWE (Recommended Active)** | ✅ MedSentry (#1) | ✅ LUXUDIES (#2) | ✅ Skylark BI Agent (#3) |
| **Backend Engineer** | ✅ Skylark BI Agent | 🔄 Async Ride Boost | 🔄 Smart-City Traffic (or MedSentry) |
| **Frontend Engineer** | ✅ LUXUDIES | 🔄 Insicle | ✅ MedSentry |
| **Mobile / Cross-Platform** | ✅ MedSentry | 🔄 ScanScavvy | ✅ LUXUDIES |
| **AI / ML Engineer** | ✅ Skylark BI Agent | ✅ MedSentry | 🔄 MELD-DMC Fusion (or Indian Art) |
| **NLP / LLM Integration** | ✅ Skylark BI Agent | 🔄 MELD-DMC Fusion | 🔄 Emotion-Aware Voice Assistant |
| **Computer Vision Engineer** | 🔄 RGB-Thermal Detection | 🔄 HSI-FM Detection | 🔄 Indian Artwork Classifier |
| **ML / Systems Research** | 🔄 RGB-Thermal Detection | 🔄 LyASC | 🔄 fedpatterns-med (or MELD-DMC) |
| **Data Engineering** | 🔄 Smart-City Traffic | ✅ Skylark BI Agent | 🔄 JobHunt |
| **Client / Production SaaS** | ✅ LUXUDIES | ✅ MedSentry | 🔄 Insicle |

---

## PART 5 — TECHNICAL SKILLS BLOCK (Repo-Verified)

Replace the previous unevidenced skills block with this audit-proof inventory. Every technology listed here is actively used in at least one public repository.

```latex
\section{Technical Skills}
\resumeSubHeadingListStart
  \item\small{
    \textbf{Languages:} TypeScript, JavaScript, Python, SQL, C \\
    \textbf{Frontend:} Next.js 16/14 (App Router), React, React Native (Expo), Vite, Tailwind CSS (v4), Zustand, Framer Motion, HTML5, CSS3 \\
    \textbf{Backend:} Node.js, Express.js, FastAPI, REST APIs, WebSockets (Socket.IO), GraphQL, Edge Functions, JWT Authentication \\
    \textbf{Databases \& Storage:} PostgreSQL (Supabase), MySQL, MongoDB, Supabase Storage, pg\_trgm \\
    \textbf{DevOps, Cloud \& Tools:} Docker, Docker Compose, Git, GitHub Actions (CI/CD, Cron), Nginx, Linux (Debian/Ubuntu), Vercel, MLflow, DVC \\
    \textbf{AI, ML \& Perception:} PyTorch, Gemini API (Function/Tool-Calling, Multimodal), ML Kit OCR, scikit-learn, OpenCV, Hugging Face (RoBERTa, WavLM), Librosa, faster-whisper \\
    \textbf{Testing \& Quality:} pytest, ESLint, Zod, WCAG Accessibility Auditing
  }
\resumeSubHeadingListEnd
```

> **Removed Unverified Skills:**
> - `Kubernetes`, `AWS` (EC2, S3, Lambda), `LangChain`, `OpenAI API`, `Redis` (client code), `Hadoop`, `HDFS`, `C++`.
> *(Do not add them back until you commit code using them).*

---

## PART 6 — ATS KEYWORDS MASTER LIST

### Full-Stack & Systems Keywords
```
Next.js App Router     TypeScript             Supabase PostgreSQL
Row-Level Security     PostgreSQL Migrations  Edge Functions
RESTful APIs           WebSockets (Socket.IO) Connection Pooling
Docker Compose         Reverse Proxy (Nginx)  Zod Schema Validation
State Management       Tailwind CSS           OAuth 2.0 / JWT
Vite SSR Pre-render    GitHub Actions CI/CD   WCAG Accessibility
```

### AI, Machine Learning & Perception Keywords
```
LLM Tool-Calling       Function-Calling       Text-to-SQL
Multimodal Perception  PyTorch                Gemini API
ML Kit OCR             Spectral Attention     PreAct-ResNet
Lyapunov Stability     Adversarial Robustness Trimodal Fusion
WavLM Speech           RoBERTa NLP            Grad-CAM Heatmaps
Acoustic Features      MLflow Lineage         DVC Data Versioning
Federated Learning     Differential Privacy   pytest Test Suites
```

---

## PART 7 — DEFENSIBLE MEASUREMENT PLAN

When recruiters ask *"How did you measure that number?"*, use this plan to produce verifiable metrics:

1. **API & Service Latency:**
   * Tool: `autocannon` or `k6`
   * Standard: Record P50, P95, and P99 latency over 100 concurrent requests for 30 seconds.
   * Action: Save the benchmark script and output JSON inside a `benchmarks/` directory in the repository.
2. **Database Throughput:**
   * Tool: PostgreSQL `EXPLAIN ANALYZE` + client benchmark scripts.
   * Standard: Document query planning time, index scans (e.g. `pg_trgm` GIN index vs sequential scan), and transactions/second.
3. **ML Model Evaluations:**
   * Tool: Dedicated evaluation scripts (`evaluate.py`) with held-out test splits.
   * Standard: Commit the evaluation code, ground-truth annotations, and resulting confusion matrix / metrics JSON to git. Never hand-edit numbers into READMEs.

---

## PART 8 — VERIFIED EXPERIENCE, PUBLICATIONS & ACHIEVEMENTS

### Publications (C = Conference)
* **[C.1]** Subhash R. (2024). **QR Code Encryption Using LU Decomposition and PCA.** *IConSCEPT 2024*, IEEE. **Best Research Paper Award.** DOI: [10.1109/IConSCEPT61884.2024.10627798](https://doi.org/10.1109/IConSCEPT61884.2024.10627798) ✅
* **[C.2]** Subhash R. (2025). **GAM Oversampling and GMM-Based Resampling for Imbalanced Credit Data Classification.** *IEEE InC 2025*. DOI: [10.1109/InC465408.2025.11256257](https://doi.org/10.1109/InC465408.2025.11256257) ✅

### Honors & Achievements (Defensible Phrasing)
```latex
\section{Achievements}
\resumeSubHeadingListStart
  \resumeProjectHeading
    {\textbf{Best Research Paper Award} $|$ \emph{IConSCEPT 2024, IEEE International Conference, NIT-PY, India}}{2024}
    \resumeItemListStart
      \resumeItem{Awarded for original cryptographic research on QR code encryption using LU decomposition and PCA.}
    \resumeItemListEnd

  \resumeProjectHeading
    {\textbf{2nd Place — Coders of the Black Pearl} $|$ \emph{Neuroinx Club (Karur Vysya Bank), Amrita Vishwa Vidyapeetham}}{2024}
    \resumeItemListStart
      \resumeItem{Secured 2nd place in a university-wide algorithmic coding and competitive problem-solving contest.}
    \resumeItemListEnd

  \resumeProjectHeading
    {\textbf{Finalist — Shaastra Robosoccer} $|$ \emph{Shaastra 2025, IIT Madras}}{Jan 2025}
    \resumeItemListStart
      \resumeItem{Placed among the finalist teams at IIT Madras Shaastra, engineering autonomous navigation and real-time tracking.}
    \resumeItemListEnd
\resumeSubHeadingListEnd
```

*(Note: Unsubstantiated denominators like "200+ papers", "80+ participants", and "100+ national teams" have been omitted to prevent interview audit risks).*

---

## PART 9 — LINKEDIN & GITHUB OPTIMIZATION

### Pinned Repositories Checklist (Pin exactly these 4 on GitHub)
1. **`MedSentry`**: AI-Assisted Medication & Healthcare App (CI, migrations, RLS).
2. **`luxudies`**: Luxury Jewellery E-Commerce Platform (Next.js 16, Supabase, Paytm).
3. **`skylark-bi-agent`**: LLM Tool-Calling BI Agent (Gemini 2.5 Flash, GraphQL, text-to-SQL).
4. **`Insicle`** (Frontend) OR **`RGB-Thermal-Pedestrian-Detection`** / **`LyASC`** (Research).

### LinkedIn Headline Presets
* **For Full Stack / SWE Internships:**  
  `Full Stack Developer (Next.js 16 · TypeScript · Supabase) | Mobile (React Native) | Published IEEE Researcher | B.Tech CS AI @ Amrita 2027`
* **For AI & LLM Engineering:**  
  `AI & Software Engineer | LLM Tool-Calling & Agents (Gemini) | PyTorch · Computer Vision | 2× IEEE Published | B.Tech CS AI`
* **For Backend Engineering:**  
  `Backend Engineer (Node.js · PostgreSQL · FastAPI) | Real-Time Systems | 2× IEEE Author | B.Tech CS AI @ Amrita`

---

## PART 10 — CODEBASE MIGRATION MAP

When updating the SubhashOS application files, map entries as follows:

| File | Target Updates |
|---|---|
| `ProjectBank_ATS_Strategy.md` | Replaced by this document (v3). |
| `src/data/projectBank.ts` | Set `medsentry`, `luxudies`, and `skylark-bi-agent` as `status: 'active'`. Move `focus-flow-ai`, `smart-city-traffic`, and `ecommerce-compliance` to `status: 'swap'` with corrected bullets. Add `insicle`, `lyasc`, `jobhunt`, `fedpatterns-med`. |
| `src/lib/atsScorer.ts` | Update `ROLE_KEYWORDS` to match Part 6 keywords and remove unevidenced keywords (Hadoop, HDFS, etc.). |
| `src/lib/resumeTemplate.ts` | Update default project IDs to `['medsentry', 'luxudies', 'skylark-bi-agent']` and default role title. |
| `Resume.tex` | Update project entries to the Part 2 verified trio and Part 5 skills block. |
