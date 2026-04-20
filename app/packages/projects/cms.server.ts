import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

// Server-only module (".server.ts") — safe to import fs, and never bundled for the browser.

export interface ProjectFrontmatter {
  title: string;
  slug: string;
  date: string;
  order?: number;
  kind: string;
  services: string;
  category: string;
  client: string;
  website?: string;
  cover: string;
  thumb: string;
  summary: string;
  tags?: string[];
  gallery?: string[];
}

export interface Project extends ProjectFrontmatter {
  html: string;        // rendered markdown body
  excerpt?: string;    // first paragraph as plain text
}

const CONTENT_DIR = path.join(process.cwd(), "content", "projects");

marked.setOptions({
  gfm: true,
  breaks: false,
});

function readFile(slug: string): { data: ProjectFrontmatter; content: string } | null {
  const file = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const parsed = matter(raw);
  return {
    data: parsed.data as ProjectFrontmatter,
    content: parsed.content,
  };
}

export function getAllProjects(): Project[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".md"));

  const projects = files
    .map((f) => {
      const slug = f.replace(/\.md$/, "");
      const parsed = readFile(slug);
      if (!parsed) return null;
      const html = marked.parse(parsed.content) as string;
      const plain = parsed.content
        .split(/\n{2,}/)
        .find((l) => l.trim() && !l.startsWith("#")) ?? "";
      return {
        ...parsed.data,
        slug: parsed.data.slug || slug,
        html,
        excerpt: plain.replace(/\[(.*?)\]\(.*?\)/g, "$1").slice(0, 220),
      } as Project;
    })
    .filter(Boolean) as Project[];

  return projects.sort((a, b) => {
    if (typeof a.order === "number" && typeof b.order === "number") {
      return a.order - b.order;
    }
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

export function getProjectBySlug(slug: string): Project | null {
  const parsed = readFile(slug);
  if (!parsed) return null;
  const html = marked.parse(parsed.content) as string;
  return {
    ...parsed.data,
    slug: parsed.data.slug || slug,
    html,
  };
}

export function getOtherProjects(slug: string, limit = 3): Project[] {
  return getAllProjects()
    .filter((p) => p.slug !== slug)
    .slice(0, limit);
}
