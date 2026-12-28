import { config } from "@/data/config";
import {
  CERTIFICATES,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
} from "@/data/constants";
import projects from "@/data/projects";
import { getBlogPosts } from "@/lib/mdx";

export const dynamic = "force-static";

export function GET() {
  const projectLines = projects.map((p) => {
    const source = p.github ? ` (source: ${p.github})` : "";
    const url = p.live && p.live !== "#" ? ` (${p.live})` : "";
    return `- ${p.title}${url}: ${p.category}${source}`;
  });

  const experience = EXPERIENCE.flatMap((e) => [
    `### ${e.title}, ${e.company}`,
    e.periods.map((p) => `${p.start} - ${p.end}`).join(", "),
    "",
    ...e.description.map((d) => `- ${d}`),
    "",
  ]);

  const education = EDUCATION.map(
    (edu) =>
      `- **${edu.degree}** — ${edu.institution} (${edu.period})${edu.score ? ` · ${edu.score}` : ""}`
  );

  const certificates = CERTIFICATES.map(
    (cert) => `- ${cert.title} — ${cert.issuer} (${cert.date})`
  );

  const posts = getBlogPosts().map(
    (post) => `- [${post.metadata.title}](${config.site}/blogs/${post.slug})`
  );

  const contactLines = [
    ...(config.phone ? [`- Phone: ${config.phone}`] : []),
    ...(config.email ? [`- Email: ${config.email.replace("@", "(at)")}`] : []),
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`,
    `- Portfolio: ${config.social.portfolio}`,
    `- Resume: ${config.site}/resume`,
  ];

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    config.summary,
    "",
    `Site: ${config.site}`,
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Experience",
    "",
    ...experience,
    "## Education",
    "",
    ...education,
    "",
    "## Certificates",
    "",
    ...certificates,
    "",
    "## Languages",
    "",
    LANGUAGES.join(", "),
    "",
    "## Writing",
    "",
    `- [Blog](${config.site}/blogs)`,
    ...posts,
    `- [Resume](${config.site}/resume)`,
    "",
    "## Contact",
    "",
    ...contactLines,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
