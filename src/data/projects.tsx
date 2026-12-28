import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { assetPath } from "@/lib/utils";

const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor).
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({
  live,
  repo,
  docs,
}: {
  live?: string;
  repo?: string;
  docs?: string;
}) => {
  return (
    <div className="flex flex-wrap items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener noreferrer"
          target="_blank"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Live App
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener noreferrer"
          target="_blank"
          href={repo}
        >
          <Button variant={"outline"} size={"sm"}>
            GitHub Repo
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      )}
      {docs && docs !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener noreferrer"
          target="_blank"
          href={docs}
        >
          <Button variant={"outline"} size={"sm"}>
            Swagger API Docs
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={assetPath(`/assets/logos/${file}`)} title={title} />,
});

const PROJECT_SKILLS = {
  python: brand("Python", "python-mono.svg"),
  fastapi: brand("FastAPI", "fastapi-mono.svg"),
  html5: brand("HTML5", "html5-mono.svg"),
  css3: brand("CSS3", "css3-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  sqlalchemy: brand("SQLAlchemy", "sqlalchemy-mono.svg"),
  alembic: brand("Alembic", "alembic-mono.svg"),
  apscheduler: brand("APScheduler", "apscheduler-mono.svg"),
  chromadb: brand("ChromaDB", "chromadb-mono.svg"),
  gemini: brand("Gemini", "gemini-mono.svg"),
  razorpay: brand("Razorpay", "razorpay-mono.svg"),
  cashfree: brand("Cashfree", "cashfree-mono.svg"),
  jwt: brand("JWT Auth", "jwt-mono.svg"),
  pydantic: brand("Pydantic", "pydantic-mono.svg"),
  pytest: brand("pytest", "pytest-mono.svg"),
  postman: brand("Postman", "postman-mono.svg"),
  render: brand("Render", "render-mono.svg"),
  rag: brand("RAG", "rag-mono.svg"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  bg?: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  docs?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "docchat-ai",
    category: "Full-Stack RAG App",
    title: "DocChat AI",
    src: `${BASE_PATH}/docchat-ai/landing.svg`,
    screenshots: ["landing.svg", "architecture.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html5,
        PROJECT_SKILLS.css3,
        PROJECT_SKILLS.js,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.fastapi,
        PROJECT_SKILLS.pydantic,
        PROJECT_SKILLS.jwt,
        PROJECT_SKILLS.sqlalchemy,
        PROJECT_SKILLS.sqlite,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.gemini,
        PROJECT_SKILLS.chromadb,
        PROJECT_SKILLS.rag,
        PROJECT_SKILLS.razorpay,
        PROJECT_SKILLS.pytest,
        PROJECT_SKILLS.postman,
        PROJECT_SKILLS.render,
      ],
    },
    live: "https://docchat-ai-z8s9.onrender.com",
    docs: "https://docchat-ai-z8s9.onrender.com/docs",
    github: "https://github.com/Lakshya-star/docchat-ai",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Upload PDFs and get answers grounded strictly in your own document,
            with source excerpts shown.
          </TypographyP>
          <TypographyP className="font-mono">
            Built a full-stack RAG app where users upload PDFs and get answers
            only from their own document, with source excerpts, using Gemini
            embeddings and ChromaDB retrieval of the top 4 chunks.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} docs={this.docs} />

          <TypographyH3 className="my-4 mt-8">
            Grounded PDF RAG &amp; Retrieval
          </TypographyH3>
          <p className="font-mono mb-2">
            PDFs are validated by extension, MIME type, and file signature,
            chunked and embedded via Gemini, and queried with ChromaDB top-4
            chunk retrieval scoped strictly to the authenticated user&apos;s
            document.
          </p>
          <SlideShow images={[`${BASE_PATH}/docchat-ai/landing.svg`]} />

          <TypographyH3 className="my-4 mt-8">
            15 REST Endpoints &amp; User Isolation
          </TypographyH3>
          <p className="font-mono mb-2">
            Designed a FastAPI backend with 15 REST endpoints, JWT login, and a
            SQLAlchemy schema (SQLite in development, PostgreSQL on Render),
            with each user limited to their own documents, chats, and payments.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Credits, Razorpay Webhooks &amp; Testing
          </TypographyH3>
          <p className="font-mono mb-2">
            Added a credits system and Razorpay payments (test mode) with
            signature verification, webhooks, and protection against double
            crediting; wrote 10 pytest tests and deployed on Render.
          </p>
          <SlideShow images={[`${BASE_PATH}/docchat-ai/architecture.svg`]} />
        </div>
      );
    },
  },
  {
    id: "turfbook",
    category: "Slot Booking & Payments",
    title: "TurfBook",
    src: `${BASE_PATH}/turfbook/landing.svg`,
    screenshots: ["landing.svg", "architecture.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html5,
        PROJECT_SKILLS.css3,
        PROJECT_SKILLS.js,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.fastapi,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.sqlalchemy,
        PROJECT_SKILLS.alembic,
        PROJECT_SKILLS.apscheduler,
        PROJECT_SKILLS.cashfree,
        PROJECT_SKILLS.jwt,
        PROJECT_SKILLS.pydantic,
        PROJECT_SKILLS.pytest,
        PROJECT_SKILLS.render,
      ],
    },
    live: "https://turfbook-oi99.onrender.com",
    docs: "https://turfbook-oi99.onrender.com/docs",
    github: "https://github.com/Lakshya-star/turfbook",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Double-booking-proof turf and court slot booking system with
            PostgreSQL row locking and Cashfree payments.
          </TypographyP>
          <TypographyP className="font-mono">
            Built a turf and court slot booking app that prevents double booking
            using PostgreSQL row locking (<code>SELECT FOR UPDATE</code>) and a
            partial unique index, with 10-minute slot holds released by an
            APScheduler job.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} docs={this.docs} />

          <TypographyH3 className="my-4 mt-8">
            Concurrency-Safe Slot Holds &amp; Expiry
          </TypographyH3>
          <p className="font-mono mb-2">
            Simultaneous booking requests contend on row-level{" "}
            <code>SELECT ... FOR UPDATE</code> locks and a partial unique index
            so only one user wins the 10-minute hold. An APScheduler background
            job automatically releases expired unpaid holds.
          </p>
          <SlideShow images={[`${BASE_PATH}/turfbook/landing.svg`]} />

          <TypographyH3 className="my-4 mt-8">
            Cashfree Payments, Webhooks &amp; Tiered Refunds
          </TypographyH3>
          <p className="font-mono mb-2">
            Integrated Cashfree payments (sandbox) with idempotent verification,
            signed webhooks, and tiered refunds (100%, 50%, 0%) by cancellation
            time, including an automatic refund when payment arrives after a
            hold expires.
          </p>

          <TypographyH3 className="my-4 mt-8">
            RBAC, Peak Pricing, Admin Analytics &amp; Migrations
          </TypographyH3>
          <p className="font-mono mb-2">
            Added JWT role-based access, dynamic peak-hour pricing, an admin
            dashboard with a revenue chart and CSV export, Alembic migrations,
            and pytest tests; deployed on Render.
          </p>
          <SlideShow images={[`${BASE_PATH}/turfbook/architecture.svg`]} />
        </div>
      );
    },
  },
];

export default projects;
