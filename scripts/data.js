/**
 * Centralized portfolio data for Shaurya Rastogi.
 * Update social profile URLs (LinkedIn, LeetCode, Codeforces) here if needed.
 */
(function () {
const PROFILE = {
  name: "Shaurya Rastogi",
  monogram: "SR",
  headlineRole: "CSE (AI & ML) Engineer & Competitive Programmer",
  roles: [
    "AI & ML Engineer",
    "Agentic AI & RAG Systems Builder",
    "Competitive Programmer (1,000+ DSA)",
    "Data Science & Analytics Practitioner",
  ],
  email: "shaurya.2428cseaiml2@kiet.edu",
  phone: "+91-9837108732",
  location: "Ghaziabad, UP · India",
  availability: "Open to AI/ML & SDE Internships",
  resumeUrl: "assets/Shaurya_Rastogi_Resume.pdf",
  resumeFilename: "Shaurya_Rastogi_Resume.pdf",
  links: {
    github: "https://github.com/ShauryaRastogi2428",
    linkedin: "https://www.linkedin.com/search/results/all/?keywords=Shaurya%20Rastogi%20KIET",
    leetcode: "https://leetcode.com/u/shaurya2428/",
    codeforces: "https://codeforces.com/profile/shaurya_2428",
  },
};

const CONSOLE_TABS = {
  agent: {
    filename: "agent_stack.py",
    lang: "Python · GenAI",
    lines: [
      { num: "01", code: '<span class="kw">from</span> langgraph.graph <span class="kw">import</span> StateGraph' },
      { num: "02", code: '<span class="kw">from</span> langchain_core.retrievers <span class="kw">import</span> BaseRetriever' },
      { num: "03", code: '' },
      { num: "04", code: '<span class="var">engineer</span> = {' },
      { num: "05", code: '    <span class="str">"name"</span>: <span class="str">"Shaurya Rastogi"</span>,' },
      { num: "06", code: '    <span class="str">"degree"</span>: <span class="str">"B.Tech CSE (AI & ML) @ KIET"</span>,' },
      { num: "07", code: '    <span class="str">"cgpa"</span>: <span class="num">8.7</span>,' },
      { num: "08", code: '    <span class="str">"core_ai"</span>: [<span class="str">"LLMs"</span>, <span class="str">"LangChain"</span>, <span class="str">"LangGraph"</span>, <span class="str">"RAG"</span>, <span class="str">"Agentic AI"</span>],' },
      { num: "09", code: '    <span class="str">"ml_cv_nlp"</span>: [<span class="str">"Deep Learning"</span>, <span class="str">"OpenCV"</span>, <span class="str">"NLP"</span>, <span class="str">"Scikit-learn"</span>],' },
      { num: "10", code: '    <span class="str">"dsa_solved"</span>: <span class="num">1000</span>  <span class="cm"># 500 LeetCode + 500 Codeforces</span>' },
      { num: "11", code: '}' },
    ],
  },
  rag: {
    filename: "rag_workflow.json",
    lang: "LangGraph · RAG",
    lines: [
      { num: "01", code: '{' },
      { num: "02", code: '  <span class="str">"pipeline"</span>: <span class="str">"agentic-rag-orchestrator"</span>,' },
      { num: "03", code: '  <span class="str">"nodes"</span>: [' },
      { num: "04", code: '    <span class="str">"query_rewrite"</span>,' },
      { num: "05", code: '    <span class="str">"hybrid_vector_retrieval"</span>,' },
      { num: "06", code: '    <span class="str">"context_relevance_grader"</span>,' },
      { num: "07", code: '    <span class="str">"tool_calling_agent"</span>,' },
      { num: "08", code: '    <span class="str">"grounded_synthesis"</span>' },
      { num: "09", code: '  ],' },
      { num: "10", code: '  <span class="str">"certifications"</span>: [<span class="str">"AWS ML Engineer – Associate"</span>, <span class="str">"AWS Cloud Practitioner"</span>]' },
      { num: "11", code: '}' },
    ],
  },
  cp: {
    filename: "cp_profile.cpp",
    lang: "C++17 · DSA",
    lines: [
      { num: "01", code: '<span class="kw">#include</span> <span class="str">&lt;bits/stdc++.h&gt;</span>' },
      { num: "02", code: '<span class="kw">using namespace</span> std;' },
      { num: "03", code: '' },
      { num: "04", code: '<span class="kw">struct</span> <span class="fn">CompetitiveProfile</span> {' },
      { num: "05", code: '    <span class="kw">int</span> leetcode_solved = <span class="num">500</span>;' },
      { num: "06", code: '    <span class="kw">int</span> codeforces_solved = <span class="num">500</span>;' },
      { num: "07", code: '    string cf_rank = <span class="str">"Pupil"</span>;' },
      { num: "08", code: '    vector&lt;string&gt; strengths = {<span class="str">"Graphs"</span>, <span class="str">"DP"</span>, <span class="str">"Trees"</span>, <span class="str">"Greedy"</span>};' },
      { num: "09", code: '};' },
      { num: "10", code: '<span class="cm">// Fast C++ algorithmic intuition + production Python AI systems</span>' },
    ],
  },
};

const SKILLS = [
  { name: "Python", category: "languages", level: "Core", note: "ML pipelines, NLP, OpenCV, backend scripting" },
  { name: "C++", category: "languages", level: "Core", note: "Competitive programming & low-latency algorithms" },
  { name: "Data Structures & Algorithms", category: "languages", level: "1,000+ Solved", note: "DP, Graphs, Trees, Greedy, Sliding Window" },
  { name: "SQL", category: "languages", level: "Proficient", note: "Analytical queries, transformations, SQLite" },

  { name: "LLMs", category: "genai", level: "AI Focus", note: "Prompt engineering, structured outputs, evaluation" },
  { name: "LangChain", category: "genai", level: "Framework", note: "Chains, tool abstractions, document loaders" },
  { name: "LangGraph", category: "genai", level: "Orchestration", note: "Stateful multi-step graphs & cyclic agent flows" },
  { name: "RAG", category: "genai", level: "Architecture", note: "Embeddings, chunking, retrieval & grounded QA" },
  { name: "Agentic AI", category: "genai", level: "Systems", note: "Autonomous tool-using reasoning workflows" },

  { name: "Machine Learning", category: "ml", level: "Core", note: "Supervised/unsupervised modeling & evaluation" },
  { name: "Deep Learning", category: "ml", level: "Foundations", note: "Neural networks & representation learning" },
  { name: "NLP", category: "ml", level: "Applied", note: "Resume parsing, keyword extraction, ATS scoring" },
  { name: "OpenCV", category: "ml", level: "Computer Vision", note: "Real-time video streams & face recognition" },
  { name: "Scikit-learn", category: "ml", level: "Toolkit", note: "TF-IDF, cosine similarity, classical ML models" },

  { name: "Pandas", category: "data", level: "Data Prep", note: "Data cleaning, feature engineering, EDA" },
  { name: "NumPy", category: "data", level: "Numerical", note: "Vectorized arrays & similarity matrices" },
  { name: "Power BI", category: "data", level: "BI", note: "Interactive KPI & business analytics dashboards" },
  { name: "Tableau", category: "data", level: "BI", note: "Visual storytelling & executive reporting" },
  { name: "Matplotlib & Seaborn", category: "data", level: "Plotting", note: "EDA charts & attendance trend visualization" },
  { name: "Excel", category: "data", level: "Analytics", note: "Structured transformations & reporting" },

  { name: "MongoDB", category: "tools", level: "NoSQL", note: "Document data modeling & storage" },
  { name: "SQLite", category: "tools", level: "Relational", note: "Embedded persistence for real-time apps" },
  { name: "GitHub", category: "tools", level: "Workflow", note: "Version control & collaborative engineering" },
  { name: "Google Colab & VS Code", category: "tools", level: "IDE", note: "Notebook experimentation & local dev" },
];

const EXPERIENCE = [
  {
    company: "Thiranex Technologies",
    role: "Data Science Intern",
    mode: "Remote",
    period: "May 2026 – June 2026",
    highlights: [
      "Collected, cleaned, and preprocessed datasets using Python, Pandas, and NumPy; performed exploratory data analysis (EDA) and built ML models using Scikit-learn.",
      "Created clear visualizations using Matplotlib and Seaborn to communicate data-driven insights.",
    ],
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
  },
  {
    company: "InAmigos Foundation",
    role: "Data Analyst Intern",
    mode: "Remote",
    period: "July 2026 – August 2026",
    highlights: [
      "Analyzed datasets using Python, SQL, and Excel to extract actionable business insights and perform data transformation.",
      "Created interactive dashboards and reports using Tableau and Power BI for business analytics tasks.",
    ],
    tags: ["Python", "SQL", "Excel", "Tableau", "Power BI"],
  },
];

const VIRTUAL_EXPERIENCE = [
  {
    org: "Deloitte Australia",
    program: "Forage · Data Analytics Job Simulation",
    year: "2026",
    focus: "Business data analysis, telemetry classification & dashboard interpretation.",
  },
  {
    org: "Tata Group",
    program: "Forage · Data Visualisation Job Simulation",
    year: "2026",
    focus: "Executive visual storytelling, KPI framing & decision-ready charts.",
  },
  {
    org: "JPMorgan Chase & Co.",
    program: "Forage · Quantitative Research Job Simulation",
    year: "2025",
    focus: "Quantitative modeling, statistical risk analysis & structured pricing tasks.",
  },
];

const PROJECTS = [
  {
    id: "face-attendance",
    title: "Digital Face Attendance System",
    category: "cv",
    categoryLabel: "Computer Vision",
    metric: "50 Unique Faces · Real-Time",
    summary:
      "Real-time facial recognition attendance automation pipeline using OpenCV and SQLite, paired with attendance trend analytics.",
    bullets: [
      "Built a real-time facial recognition attendance system using OpenCV, automating manual roll-calls and persisting logs in SQLite.",
      "Captured and recognized 50 unique faces in real-time and generated attendance trend graphs for longitudinal tracking.",
    ],
    tech: ["Python", "OpenCV", "Face Recognition", "SQLite"],
    pipeline: [
      { step: "01", title: "Video Frame Capture", detail: "OpenCV webcam stream acquisition & face bounding-box detection." },
      { step: "02", title: "Feature Encoding", detail: "128-D facial embedding extraction & cosine/L2 matching against enrolled profiles." },
      { step: "03", title: "SQLite Logging", detail: "De-duplicated timestamped attendance entries stored in local SQLite DB." },
      { step: "04", title: "Trend Visualization", detail: "Automated attendance rate charts generated across 50 unique student profiles." },
    ],
    demoType: "attendance",
    github: "https://github.com/ShauryaRastogi2428",
  },
  {
    id: "ai-resume-analyzer",
    title: "AI Resume Analyzer",
    category: "nlp",
    categoryLabel: "NLP & Machine Learning",
    metric: "ATS Scoring · JD Matching",
    summary:
      "NLP-powered resume parsing and job-description evaluation tool providing actionable ATS compatibility and keyword gap feedback.",
    bullets: [
      "Developed an AI-powered tool to parse resumes and evaluate them against target job descriptions using NLP techniques.",
      "Delivered structured feedback on keyword matching, formatting hygiene, and ATS compatibility to boost shortlisting odds.",
    ],
    tech: ["Python", "NLP", "Machine Learning"],
    pipeline: [
      { step: "01", title: "Document Parsing", detail: "Text extraction, tokenization, stopword cleanup, and section segmentation." },
      { step: "02", title: "JD Skill Extraction", detail: "Entity & keyword extraction from target job descriptions." },
      { step: "03", title: "Semantic & ATS Scoring", detail: "Vector similarity + formatting & section completeness heuristics." },
      { step: "04", title: "Actionable Report", detail: "Matched vs. missing keywords and prioritized improvement suggestions." },
    ],
    demoType: "ats",
    github: "https://github.com/ShauryaRastogi2428",
  },
  {
    id: "movie-recommender",
    title: "Movie Recommendation System",
    category: "ml",
    categoryLabel: "Recommender Systems",
    metric: "Hybrid Filtering · Cosine Similarity",
    summary:
      "Personalized recommendation engine combining content-based metadata vectorization and collaborative filtering with Scikit-learn.",
    bullets: [
      "Built a recommendation engine using content-based and collaborative filtering to surface movies tailored to user preferences.",
      "Applied cosine similarity and vectorization on rich movie metadata to generate ranked personalized recommendations.",
    ],
    tech: ["Python", "Machine Learning", "Pandas", "Scikit-learn"],
    pipeline: [
      { step: "01", title: "Metadata Curation", detail: "Cleaned genres, cast, keywords & overviews with Pandas." },
      { step: "02", title: "Feature Vectorization", detail: "Bag-of-Words / TF-IDF sparse vector representation of movie tags." },
      { step: "03", title: "Similarity Matrix", detail: "Pairwise cosine similarity computation + collaborative signal blending." },
      { step: "04", title: "Top-K Ranking", detail: "Low-latency ranked top-N movie suggestions with match scores." },
    ],
    demoType: "recommender",
    github: "https://github.com/ShauryaRastogi2428",
  },
];

const CERTIFICATIONS = [
  {
    title: "AWS Certified Machine Learning Engineer – Associate",
    issuer: "Amazon Web Services (AWS)",
    code: "ML-ASSOC",
    accent: "cyan",
    focus: "End-to-end ML workflows, feature engineering, model tuning & AWS deployment.",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    code: "CLF-C02",
    accent: "indigo",
    focus: "Cloud architecture fundamentals, IAM security, compute, storage & cost models.",
  },
  {
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    code: "CISCO-DS",
    accent: "emerald",
    focus: "Data lifecycle, exploratory analysis, statistical reasoning & business use cases.",
  },
  {
    title: "AI For Everyone",
    issuer: "DeepLearning.AI",
    code: "DL.AI",
    accent: "violet",
    focus: "AI strategy, ML workflow design, ethical AI & real-world product integration.",
  },
];

const EDUCATION = [
  {
    institution: "KIET Group of Institutions (Deemed to be University)",
    location: "Ghaziabad, UP",
    degree: "B.Tech in Computer Science & Engineering (AI & ML)",
    score: "CGPA: 8.7 / 10",
    period: "2024 – 2028",
    highlights: [
      "Specialization in Artificial Intelligence & Machine Learning",
      "Strong foundation in DSA, OOPs, DBMS, and applied ML/LLM systems",
    ],
  },
  {
    institution: "Rishabh Academy",
    location: "India",
    degree: "Senior Secondary & Secondary Education",
    score: "Class XII: 89%  |  Class X: 93.2%",
    period: "Completed",
    highlights: [
      "Consistent academic excellence across Science & Mathematics",
    ],
  },
];

const CODING_PROFILES = [
  {
    platform: "GitHub",
    handle: "@ShauryaRastogi2428",
    metric: "Open Source & AI Projects",
    detail: "ML pipelines, Computer Vision systems, NLP tools, and Python/C++ implementations.",
    url: "https://github.com/ShauryaRastogi2428",
    cta: "Visit GitHub",
    badge: "Active",
    accent: "cyan",
  },
  {
    platform: "LeetCode",
    handle: "@shaurya2428 · 500 Solved",
    metric: "500 Problems",
    detail: "Data Structures & Algorithms mastery across Arrays, Trees, Graphs, Dynamic Programming, and Greedy.",
    url: "https://leetcode.com/u/shaurya2428/",
    cta: "Open LeetCode",
    badge: "500 Solved",
    accent: "amber",
  },
  {
    platform: "Codeforces",
    handle: "@shaurya_2428 · Pupil · 500 Solved",
    metric: "Pupil · 500 Problems",
    detail: "Competitive programming speed & algorithmic problem solving in C++ under timed contest constraints.",
    url: "https://codeforces.com/profile/shaurya_2428",
    cta: "Open Codeforces",
    badge: "Pupil Rank",
    accent: "emerald",
  },
];

window.PORTFOLIO_DATA = {
  PROFILE,
  CONSOLE_TABS,
  SKILLS,
  EXPERIENCE,
  VIRTUAL_EXPERIENCE,
  PROJECTS,
  CERTIFICATIONS,
  EDUCATION,
  CODING_PROFILES,
};
})();
