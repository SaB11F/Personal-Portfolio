// Adds new public LinkedIn posts to data/linkedinSynced.json for the Lab page.
//
// Reads the member's own posts through LinkedIn's Member Data Portability API
// (EU/EEA/Swiss members only): Snapshot API, domain MEMBER_SHARE_INFO, which
// returns the same rows as Shares.csv in a LinkedIn data export.
//
//   LINKEDIN_DMA_TOKEN=... node scripts/linkedin-sync.mjs
//   node scripts/linkedin-sync.mjs --from-file rows.json   # offline test
//
// Posts dated on or before the newest hand-written entry in data/blogContent.js
// are ignored, so the curated entries are never duplicated.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_FILE = path.join(root, "data/linkedinSynced.json");
const SNAPSHOT_URL =
  "https://api.linkedin.com/rest/memberSnapshotData?q=criteria&domain=MEMBER_SHARE_INFO";
// The Snapshot API answers 426 to any other version.
const API_VERSION = "202312";
const MAX_PAGES = 200;
// "MEMBER_NETWORK" is how the snapshot labels an ordinary "Anyone" post.
// Anything else is skipped: missing a post is better than publishing a private one.
const PUBLIC_VISIBILITIES = new Set(["MEMBER_NETWORK", "PUBLIC"]);

function fail(message) {
  console.error(`linkedin-sync: ${message}`);
  process.exit(1);
}

async function fetchRows(token) {
  const rows = [];
  let url = SNAPSHOT_URL;
  for (let page = 0; url && page < MAX_PAGES; page += 1) {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}`, "Linkedin-Version": API_VERSION },
    });
    if (res.status === 404) break; // "No data found": past the last page
    if (res.status === 401) {
      fail("token expired or revoked: generate a new one and update the LINKEDIN_DMA_TOKEN secret");
    }
    if (res.status === 403) {
      fail("access denied: the app needs the Member Data Portability API (Member) product and the r_dma_portability_self_serve scope");
    }
    if (!res.ok) fail(`snapshot API ${res.status}: ${(await res.text()).slice(0, 300)}`);

    const data = await res.json();
    for (const element of data.elements ?? []) {
      if (element.snapshotDomain === "MEMBER_SHARE_INFO") rows.push(...(element.snapshotData ?? []));
    }
    const next = (data.paging?.links ?? []).find((link) => link.rel === "next")?.href;
    url = next?.startsWith("/rest/memberSnapshotData?") ? `https://api.linkedin.com${next}` : null;
  }
  return rows;
}

// Snapshot dates are "YYYY-MM-DD HH:MM:SS" in UTC with no zone marker.
function parseDate(value) {
  const text = String(value ?? "").trim();
  const match = text.match(/^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}(?::\d{2})?))?/);
  return match ? match[1] : null;
}

// Feed posts only: group posts carry the same visibility, and only their link differs.
function postUrn(link) {
  let decoded = String(link ?? "");
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // keep the raw string
  }
  return decoded.match(/urn:li:(?:share|ugcPost|activity):\d+/)?.[0] ?? null;
}

function clip(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 20)).trim()}…`;
}

export function toEntry(row) {
  if (!PUBLIC_VISIBILITIES.has(String(row.Visibility ?? ""))) return null;
  const id = postUrn(row.ShareLink);
  const date = parseDate(row.Date);
  const text = String(row.ShareCommentary ?? "").replace(/\r/g, "").trim();
  if (!id || !date || !text) return null;

  const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
  const prose = lines.filter((line) => !/^(#\S+\s*)+$/.test(line));
  const first = prose[0] ?? lines[0];
  const firstSentence = first.match(/^.+?[.!?](\s|$)/)?.[0].trim() ?? first;
  const rest = prose.join(" ").slice(firstSentence.length).trim();
  const hashtag = text.match(/#([\p{L}\d]+)/u)?.[1];

  return {
    slug: id.replace(/[^a-z0-9]+/gi, "-").toLowerCase(),
    id,
    title: clip(firstSentence, 80),
    excerpt: clip(rest || firstSentence, 200),
    topic: hashtag ? hashtag.replace(/([a-z])([A-Z])/g, "$1 $2") : "LinkedIn",
    isoDate: date,
    date: new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }),
    href: `https://www.linkedin.com/feed/update/${id}/`,
  };
}

async function newestCuratedDate() {
  const { default: content } = await import(path.join(root, "data/blogContent.js"));
  const dates = [content.featured, ...content.fragments].map((post) => Date.parse(post.date));
  return new Date(Math.max(...dates)).toISOString().slice(0, 10);
}

async function main() {
  const args = process.argv.slice(2);
  const fromFile = args[args.indexOf("--from-file") + 1];
  let rows;
  if (args.includes("--from-file")) {
    rows = JSON.parse(fs.readFileSync(fromFile, "utf8"));
  } else {
    const token = process.env.LINKEDIN_DMA_TOKEN;
    if (!token) fail("LINKEDIN_DMA_TOKEN is not set");
    rows = await fetchRows(token);
  }

  const since = await newestCuratedDate();
  const existing = JSON.parse(fs.readFileSync(OUT_FILE, "utf8"));
  const known = new Set(existing.map((post) => post.id));
  const added = [];
  for (const row of rows) {
    const entry = toEntry(row);
    if (!entry || entry.isoDate <= since || known.has(entry.id)) continue;
    known.add(entry.id);
    added.push(entry);
  }

  console.log(`linkedin-sync: ${rows.length} row(s) read, ${added.length} new post(s) found`);
  if (args.includes("--dry-run")) {
    const publicPosts = rows.map(toEntry).filter(Boolean);
    const visibilities = [...new Set(rows.map((row) => String(row.Visibility)))].join(", ");
    console.log(`public feed posts in snapshot: ${publicPosts.length}; visibilities seen: ${visibilities}; cutoff: after ${since}`);
    for (const post of added) {
      console.log(`- ${post.date} | ${post.topic} | ${post.title}\n  ${post.excerpt}\n  ${post.href}`);
    }
    console.log("dry run: nothing written");
    return;
  }

  const all = [...existing, ...added].sort((a, b) => b.isoDate.localeCompare(a.isoDate));
  fs.writeFileSync(OUT_FILE, `${JSON.stringify(all, null, 2)}\n`);
  console.log(`linkedin-sync: ${added.length} new post(s) added`);
}

main();
