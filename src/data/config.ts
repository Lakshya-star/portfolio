const config = {
  title: "Lakshya Mittal | Software Engineer & Full-Stack Python Developer",
  description: {
    long: "Lakshya Mittal — Final-year BCA student with two web development internships and hands-on experience in Python, FastAPI, HTML, CSS, JavaScript, SQL, PostgreSQL, RAG, Gemini, Razorpay, and Cashfree. Builder of DocChat AI and TurfBook.",
    short:
      "Portfolio of Lakshya Mittal — Final-year BCA student building full-stack Python & FastAPI web apps with AI and payment systems.",
  },
  keywords: [
    "Lakshya Mittal",
    "Lakshya",
    "portfolio",
    "software engineer",
    "full-stack developer",
    "BCA",
    "Python",
    "FastAPI",
    "JavaScript",
    "SQL",
    "PostgreSQL",
    "SQLite",
    "SQLAlchemy",
    "Alembic",
    "APScheduler",
    "RAG",
    "Gemini",
    "ChromaDB",
    "DocChat AI",
    "TurfBook",
    "Razorpay",
    "Cashfree",
    "web development",
  ],
  author: "Lakshya Mittal",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "Final-Year BCA Student & Full-Stack Python Developer",
  summary:
    "Final-year BCA student with two web development internships and hands-on experience in Python, HTML, CSS and JavaScript. Built and deployed two full-stack Python projects with FastAPI and payment gateways: DocChat AI, a RAG app, and TurfBook, a double-booking-proof slot booking system. Seeking an entry-level software engineering role.",
  email: "lakshya9084@gmail.com",
  phone: "9084141781",
  site: "https://lakshya-star.github.io/portfolio",

  // for github stars button
  githubUsername: "Lakshya-star",
  githubRepo: "portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/thelakshyamittal/",
    github: "https://github.com/Lakshya-star",
    portfolio: "https://lakshya-star.github.io/portfolio/",
  },
};
export { config };
