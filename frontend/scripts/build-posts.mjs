// Turns content/posts/*.md into data/posts.generated.json for the blog pages.
// Front matter: title, date (YYYY-MM-DD), topic, excerpt, draft, linkedin.
// Posts with `draft: true` are left out of the site.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { marked } from "marked";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const postsDir = path.join(root, "content/posts");
const outFile = path.join(root, "data/posts.generated.json");

const REQUIRED = ["title", "date", "topic", "excerpt"];

function toIsoDate(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value);
}

export function slugFromFile(file) {
  return path.basename(file, ".md").replace(/^\d{4}-\d{2}-\d{2}-/, "");
}

export function loadPost(file) {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const missing = REQUIRED.filter((key) => !data[key]);
  if (missing.length) {
    throw new Error(`${path.basename(file)}: missing front matter ${missing.join(", ")}`);
  }
  const date = toIsoDate(data.date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`${path.basename(file)}: date must be YYYY-MM-DD`);
  }
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return {
    slug: slugFromFile(file),
    title: String(data.title),
    date,
    dateLabel: new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }),
    topic: String(data.topic),
    excerpt: String(data.excerpt),
    readTime: `${Math.max(1, Math.round(words / 220))} min read`,
    draft: data.draft === true,
    linkedin: data.linkedin ? String(data.linkedin).trim() : "",
    html: marked.parse(content),
  };
}

function main() {
  const files = fs.existsSync(postsDir)
    ? fs.readdirSync(postsDir).filter((f) => f.endsWith(".md") && !f.startsWith("_")).map((f) => path.join(postsDir, f))
    : [];
  const posts = files
    .map(loadPost)
    .filter((post) => !post.draft)
    .map(({ draft, linkedin, ...post }) => post)
    .sort((a, b) => b.date.localeCompare(a.date));

  const slugs = new Set();
  for (const post of posts) {
    if (slugs.has(post.slug)) throw new Error(`Duplicate post slug: ${post.slug}`);
    slugs.add(post.slug);
  }

  fs.writeFileSync(outFile, `${JSON.stringify(posts, null, 2)}\n`);
  console.log(`build-posts: ${posts.length} post(s) -> data/posts.generated.json`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
