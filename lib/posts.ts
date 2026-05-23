import fs from "node:fs";
import path from "node:path";

export type Post = {
  slug: string;
  title: string;
  date: string;
  image: string;
  description: string;
  content: string;
  summary: string;
};

const postsDirectory = path.join(process.cwd(), "content", "post");

function readFrontMatter(source: string) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { data: {} as Record<string, string>, content: source };
  }

  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) continue;
    const key = line.slice(0, separatorIndex).trim();
    const value = line
      .slice(separatorIndex + 1)
      .trim()
      .replace(/^"|"$/g, "");
    data[key] = value;
  }

  return { data, content: match[2].trim() };
}

function toSlug(filename: string) {
  return filename.replace(/\.md$/i, "").toLowerCase();
}

function normalizeImage(image = "") {
  const withoutQuotes = image.replace(/^"|"$/g, "");
  return withoutQuotes.startsWith("/") ? withoutQuotes : `/${withoutQuotes}`;
}

function createSummary(content: string) {
  return content.replace(/\s+/g, " ").trim().slice(0, 100);
}

export function getPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) return [];

  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(postsDirectory, file), "utf8");
      const { data, content } = readFrontMatter(raw);

      return {
        slug: toSlug(file),
        title: data.title ?? toSlug(file),
        date: data.date ?? "",
        image: normalizeImage(data.image),
        description: data.description ?? "",
        content,
        summary: createSummary(content)
      };
    })
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

export function getPost(slug: string) {
  return getPosts().find((post) => post.slug === slug);
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));
}

export function renderMarkdownParagraphs(content: string) {
  return content
    .split(/\r?\n\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}
