// Posts a blog post's `linkedin:` text to LinkedIn, with a link to the post.
//
//   node scripts/linkedin-publish.mjs content/posts/2027-01-05-x.md [...more]
//   node scripts/linkedin-publish.mjs --whoami     # prints your person URN
//   node scripts/linkedin-publish.mjs --dry-run <file>
//
// Env: LINKEDIN_ACCESS_TOKEN (scopes: openid profile w_member_social),
//      LINKEDIN_PERSON_URN (urn:li:person:...), SITE_URL (default https://kolednik.com).
import { loadPost } from "./build-posts.mjs";

const API = "https://api.linkedin.com";
const LINKEDIN_VERSION = process.env.LINKEDIN_VERSION || "202611";
const SITE_URL = (process.env.SITE_URL || "https://kolednik.com").replace(/\/$/, "");
const token = process.env.LINKEDIN_ACCESS_TOKEN;

// Post commentary uses LinkedIn's "little text" format: these characters must be
// escaped or the text can be cut off. # and @ stay as-is so hashtags work.
export function escapeLittleText(text) {
  return text.replace(/[\\|{}[\]()<>*_~]/g, (ch) => `\\${ch}`);
}

function fail(message) {
  console.error(`linkedin-publish: ${message}`);
  process.exit(1);
}

async function whoami() {
  const res = await fetch(`${API}/v2/userinfo`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) fail(`userinfo ${res.status}: ${await res.text()}`);
  const info = await res.json();
  console.log(`LINKEDIN_PERSON_URN=urn:li:person:${info.sub}  (${info.name})`);
}

async function waitForPage(url) {
  for (let attempt = 1; attempt <= 30; attempt += 1) {
    const res = await fetch(url, { redirect: "follow" }).catch(() => null);
    if (res?.ok && (await res.text()).includes("post-body")) return;
    console.log(`waiting for ${url} to go live (${attempt}/30)`);
    await new Promise((r) => setTimeout(r, 30_000));
  }
  fail(`${url} is not live after 15 minutes; not posting to LinkedIn`);
}

async function publish(file, { dryRun }) {
  const post = loadPost(file);
  if (post.draft) {
    console.log(`skip ${file}: draft`);
    return;
  }
  if (!post.linkedin) {
    console.log(`skip ${file}: no linkedin text`);
    return;
  }
  const url = `${SITE_URL}/blog/${post.slug}`;
  const body = {
    author: process.env.LINKEDIN_PERSON_URN,
    commentary: `${escapeLittleText(post.linkedin)}\n\n${url}`,
    visibility: "PUBLIC",
    distribution: {
      feedDistribution: "MAIN_FEED",
      targetEntities: [],
      thirdPartyDistributionChannels: [],
    },
    content: {
      article: { source: url, title: post.title, description: post.excerpt },
    },
    lifecycleState: "PUBLISHED",
    isReshareDisabledByAuthor: false,
  };

  if (dryRun) {
    console.log(JSON.stringify(body, null, 2));
    return;
  }
  if (!body.author?.startsWith("urn:li:person:")) fail("LINKEDIN_PERSON_URN is not set");

  await waitForPage(url);
  const res = await fetch(`${API}/rest/posts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "LinkedIn-Version": LINKEDIN_VERSION,
      "X-Restli-Protocol-Version": "2.0.0",
    },
    body: JSON.stringify(body),
  });
  if (res.status === 401) {
    fail("token rejected (401). It expires every 60 days: create a new one and update the LINKEDIN_ACCESS_TOKEN secret");
  }
  if (res.status !== 201) fail(`posts API ${res.status}: ${await res.text()}`);
  console.log(`posted ${file} -> ${res.headers.get("x-restli-id")}`);
}

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const files = args.filter((a) => !a.startsWith("--"));

if (!dryRun && !token) fail("LINKEDIN_ACCESS_TOKEN is not set");
if (args.includes("--whoami")) {
  await whoami();
} else {
  if (!files.length) console.log("no posts to publish");
  for (const file of files) await publish(file, { dryRun });
}
