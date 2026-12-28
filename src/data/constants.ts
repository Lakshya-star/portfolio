// order = keycap layout, 6 per row (4 rows x 6 cols = 24 keys)
export enum SkillNames {
  PYTHON = "python",
  JS = "js",
  CSHARP = "csharp",
  HTML5 = "html5",
  CSS3 = "css3",
  FASTAPI = "fastapi",
  JWT = "jwt",
  PYDANTIC = "pydantic",
  RAZORPAY = "razorpay",
  CASHFREE = "cashfree",
  APSCHEDULER = "apscheduler",
  POSTMAN = "postman",
  SQLITE = "sqlite",
  POSTGRES = "postgres",
  SQLALCHEMY = "sqlalchemy",
  ALEMBIC = "alembic",
  RAG = "rag",
  GEMINI = "gemini",
  CHROMADB = "chromadb",
  GIT = "git",
  GITHUB = "github",
  PYTEST = "pytest",
  RENDER = "render",
  DSA = "dsa",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.PYTHON]: {
    id: 1,
    name: "python",
    label: "Python",
    shortDescription: "Full-stack backends, RAG pipelines, and concurrency-safe APIs.",
    color: "#3776ab",
    icon: "/assets/skills/python.svg",
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    keyboardColor: "#2b6cb0",
  },
  [SkillNames.JS]: {
    id: 2,
    name: "js",
    label: "JavaScript",
    shortDescription: "Interactive UIs, fetch API flows, and client-side logic.",
    color: "#f0db4f",
    icon: "/assets/skills/js.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: "#ff9408",
  },
  [SkillNames.CSHARP]: {
    id: 3,
    name: "csharp",
    label: "C#",
    shortDescription: "Object-oriented programming and typed application logic.",
    color: "#9b4f96",
    icon: "/assets/skills/csharp.svg",
    keyboardIcon: "/assets/keyboard/logos/csharp.svg",
    keyboardColor: "#7e22ce",
  },
  [SkillNames.HTML5]: {
    id: 4,
    name: "html5",
    label: "HTML5",
    shortDescription: "Semantic markup and accessible responsive layouts.",
    color: "#e34f26",
    icon: "/assets/skills/html5.svg",
    keyboardIcon: "/assets/keyboard/logos/html5.svg",
    keyboardColor: "#ea580c",
  },
  [SkillNames.CSS3]: {
    id: 5,
    name: "css3",
    label: "CSS3",
    shortDescription: "Cross-browser responsive styling for desktop and mobile.",
    color: "#1572b6",
    icon: "/assets/skills/css3.svg",
    keyboardIcon: "/assets/keyboard/logos/css3.svg",
    keyboardColor: "#0284c7",
  },
  [SkillNames.FASTAPI]: {
    id: 6,
    name: "fastapi",
    label: "FastAPI",
    shortDescription: "High-speed Python REST backends powering DocChat AI & TurfBook.",
    color: "#009688",
    icon: "/assets/skills/fastapi.svg",
    keyboardIcon: "/assets/keyboard/logos/fastapi.svg",
    keyboardColor: "#0d9488",
  },
  [SkillNames.JWT]: {
    id: 7,
    name: "jwt",
    label: "JWT Auth",
    shortDescription: "Role-based access control, bcrypt hashing, and user scoping.",
    color: "#d63aff",
    icon: "/assets/skills/jwt.svg",
    keyboardIcon: "/assets/keyboard/logos/jwt.svg",
    keyboardColor: "#9333ea",
  },
  [SkillNames.PYDANTIC]: {
    id: 8,
    name: "pydantic",
    label: "Pydantic",
    shortDescription: "Strict request/response schema validation in Python.",
    color: "#e92063",
    icon: "/assets/skills/pydantic.svg",
    keyboardIcon: "/assets/keyboard/logos/pydantic.svg",
    keyboardColor: "#db2777",
  },
  [SkillNames.RAZORPAY]: {
    id: 9,
    name: "razorpay",
    label: "Razorpay",
    shortDescription: "Test-mode orders, signature verification, and webhook guards.",
    color: "#3395ff",
    icon: "/assets/skills/razorpay.svg",
    keyboardIcon: "/assets/keyboard/logos/razorpay.svg",
    keyboardColor: "#1d4ed8",
  },
  [SkillNames.CASHFREE]: {
    id: 10,
    name: "cashfree",
    label: "Cashfree",
    shortDescription: "Sandbox checkout, idempotent verification, signed webhooks, and refunds.",
    color: "#10b981",
    icon: "/assets/skills/cashfree.svg",
    keyboardIcon: "/assets/keyboard/logos/cashfree.svg",
    keyboardColor: "#059669",
  },
  [SkillNames.APSCHEDULER]: {
    id: 11,
    name: "apscheduler",
    label: "APScheduler",
    shortDescription: "Background jobs releasing expired 10-minute slot holds safely.",
    color: "#f59e0b",
    icon: "/assets/skills/apscheduler.svg",
    keyboardIcon: "/assets/keyboard/logos/apscheduler.svg",
    keyboardColor: "#d97706",
  },
  [SkillNames.POSTMAN]: {
    id: 12,
    name: "postman",
    label: "Postman",
    shortDescription: "API collections and endpoint integration testing.",
    color: "#ff6c37",
    icon: "/assets/skills/postman.svg",
    keyboardIcon: "/assets/keyboard/logos/postman.svg",
    keyboardColor: "#ea580c",
  },
  [SkillNames.SQLITE]: {
    id: 13,
    name: "sqlite",
    label: "SQLite",
    shortDescription: "Lightweight local SQL storage for fast dev iteration.",
    color: "#0f80cc",
    icon: "/assets/skills/sqlite.svg",
    keyboardIcon: "/assets/keyboard/logos/sqlite.svg",
    keyboardColor: "#0369a1",
  },
  [SkillNames.POSTGRES]: {
    id: 14,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription: "Row locking (SELECT FOR UPDATE), partial unique indexes, and prod DB.",
    color: "#336791",
    icon: "/assets/skills/postgres.svg",
    keyboardIcon: "/assets/keyboard/logos/postgres.svg",
    keyboardColor: "#146888",
  },
  [SkillNames.SQLALCHEMY]: {
    id: 15,
    name: "sqlalchemy",
    label: "SQLAlchemy",
    shortDescription: "ORM models, relations, and transactional SQL workflows.",
    color: "#d71f00",
    icon: "/assets/skills/sqlalchemy.svg",
    keyboardIcon: "/assets/keyboard/logos/sqlalchemy.svg",
    keyboardColor: "#b91c1c",
  },
  [SkillNames.ALEMBIC]: {
    id: 16,
    name: "alembic",
    label: "Alembic",
    shortDescription: "Versioned database schema migrations for PostgreSQL.",
    color: "#6366f1",
    icon: "/assets/skills/alembic.svg",
    keyboardIcon: "/assets/keyboard/logos/alembic.svg",
    keyboardColor: "#4f46e5",
  },
  [SkillNames.RAG]: {
    id: 17,
    name: "rag",
    label: "RAG",
    shortDescription: "Document-only PDF Q&A with chunk retrieval and source excerpts.",
    color: "#10b981",
    icon: "/assets/skills/rag.svg",
    keyboardIcon: "/assets/keyboard/logos/rag.svg",
    keyboardColor: "#0d9488",
  },
  [SkillNames.GEMINI]: {
    id: 18,
    name: "gemini",
    label: "Gemini",
    shortDescription: "LLM reasoning and embeddings via Google Gemini APIs.",
    color: "#4285f4",
    icon: "/assets/skills/gemini.svg",
    keyboardIcon: "/assets/keyboard/logos/gemini.svg",
    keyboardColor: "#2563eb",
  },
  [SkillNames.CHROMADB]: {
    id: 19,
    name: "chromadb",
    label: "ChromaDB",
    shortDescription: "Vector storage and top-4 semantic chunk retrieval.",
    color: "#ff6b35",
    icon: "/assets/skills/chromadb.svg",
    keyboardIcon: "/assets/keyboard/logos/chromadb.svg",
    keyboardColor: "#ea580c",
  },
  [SkillNames.GIT]: {
    id: 20,
    name: "git",
    label: "Git",
    shortDescription: "Branching, clean commits, and collaborative version control.",
    color: "#f1502f",
    icon: "/assets/skills/git.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#ff4622",
  },
  [SkillNames.GITHUB]: {
    id: 21,
    name: "github",
    label: "GitHub",
    shortDescription: "Open-source repositories, PRs, and Pages hosting.",
    color: "#6e5494",
    icon: "/assets/skills/github.svg",
    keyboardIcon: "/assets/keyboard/logos/github.svg",
    keyboardColor: "#333537",
  },
  [SkillNames.PYTEST]: {
    id: 22,
    name: "pytest",
    label: "pytest",
    shortDescription: "Automated backend test suites with mocked APIs and webhooks.",
    color: "#0a9edc",
    icon: "/assets/skills/pytest.svg",
    keyboardIcon: "/assets/keyboard/logos/pytest.svg",
    keyboardColor: "#0284c7",
  },
  [SkillNames.RENDER]: {
    id: 23,
    name: "render",
    label: "Render",
    shortDescription: "Production web deployments with managed PostgreSQL.",
    color: "#10b981",
    icon: "/assets/skills/render.svg",
    keyboardIcon: "/assets/keyboard/logos/render.svg",
    keyboardColor: "#0d9488",
  },
  [SkillNames.DSA]: {
    id: 24,
    name: "dsa",
    label: "OOP & DSA",
    shortDescription: "Core CS fundamentals, data structures, and debugging.",
    color: "#f59e0b",
    icon: "/assets/skills/dsa.svg",
    keyboardIcon: "/assets/keyboard/logos/dsa.svg",
    keyboardColor: "#d97706",
  },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "May 2026", end: "Jul 2026" }],
    title: "Web Developer Intern",
    company: "InAmigos Foundation",
    description: [
      "Built front-end and back-end features for web applications using HTML5, CSS3 and JavaScript.",
      "Used AI coding tools to generate, review and debug code, and tested and fixed bugs across browsers before release.",
    ],
    skills: [
      SkillNames.HTML5,
      SkillNames.CSS3,
      SkillNames.JS,
      SkillNames.GIT,
      SkillNames.GITHUB,
    ],
  },
  {
    id: 2,
    periods: [{ start: "May 2025", end: "Jul 2025" }],
    title: "Web Designer Intern",
    company: "Byte Bridge Infotech",
    description: [
      "Built responsive web pages with HTML5, CSS3 and JavaScript that display consistently on desktop, tablet and mobile.",
      "Fixed CSS and JavaScript bugs found in cross-browser testing, and worked with teammates on layout improvements, several of which were adopted into the team's pages.",
    ],
    skills: [
      SkillNames.HTML5,
      SkillNames.CSS3,
      SkillNames.JS,
      SkillNames.GIT,
    ],
  },
];

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  score?: string;
};

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Christ (Deemed to be University), Delhi NCR",
    period: "Jul 2024 – Pursuing",
  },
  {
    degree: "XII (CBSE)",
    institution: "Pioneer Public School, Muzaffarnagar",
    period: "2024",
  },
  {
    degree: "X (CBSE)",
    institution: "MG Public School, Muzaffarnagar",
    period: "2022",
  },
];

export type CertificateItem = {
  title: string;
  issuer: string;
  date: string;
};

export const CERTIFICATES: CertificateItem[] = [
  {
    title: "Cloud Foundations (AWS Academy Graduate)",
    issuer: "AWS Academy",
    date: "Oct 2026",
  },
  {
    title: "Advanced Python: File Operations",
    issuer: "Onwingspan",
    date: "Jul 2026",
  },
  {
    title: "Internet of Things",
    issuer: "Onwingspan",
    date: "Jan 2026",
  },
  {
    title: "Generative AI (VIUP122)",
    issuer: "Intel® Unnati Program",
    date: "2024-26",
  },
  {
    title: "Artificial Intelligence (VIUP111)",
    issuer: "Intel® Unnati Program",
    date: "2024-26",
  },
];

export const LANGUAGES: string[] = ["Hindi", "English"];

export const CORE_CS: string[] = [
  "OOP",
  "DSA",
  "Debugging",
  "REST APIs",
  "SQL",
  "Embeddings",
  "Prompt Engineering",
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
