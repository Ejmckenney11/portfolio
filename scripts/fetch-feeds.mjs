// ─────────────────────────────────────────────────────────────
// fetch-feeds.mjs — the site's ingestion pipeline.
//
//   site.config.mjs ──► fetch each source ──► normalize ──► src/data/feed.json
//
// Design choices (the same ideas as a production data pipeline):
//  • One normalized schema for every item, whatever the source.
//  • Each source fails independently. If Substack is down, GitHub still updates.
//  • On failure we keep that source's last good items (from the previous
//    feed.json) and record the error, so the site never goes blank.
//  • Every run records per-source health (status, count, newest item, error)
//    which the site renders as the "Feed health" panel.
//
// Run:  npm run feeds            (real fetch)
//       SAMPLE=1 npm run feeds   (fills empty sources with labeled sample rows,
//                                 for previewing the design before setup)
// ─────────────────────────────────────────────────────────────
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { XMLParser } from "fast-xml-parser";
import { sources, manualItems } from "../site.config.mjs";

const OUT = new URL("../src/data/feed.json", import.meta.url);
const SAMPLE = process.env.SAMPLE === "1";
const UA = "elijahmckenney.com feed builder (+https://www.elijahmckenney.com)";

// ── helpers ──────────────────────────────────────────────────
const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@" });
const asArray = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
const text = (x) => (typeof x === "object" && x !== null ? x["#text"] ?? "" : x ?? "");

function strip(html = "", max = 220) {
  const t = String(html)
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;/g, "’")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
  return t.length > max ? t.slice(0, max).replace(/\s\S*$/, "") + "…" : t;
}

async function get(url, as = "text") {
  const headers = { "User-Agent": UA };
  if (url.includes("api.github.com") && process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${new URL(url).host}`);
  return as === "json" ? res.json() : res.text();
}

// ── fetchers: each returns normalized items ──────────────────
// Normalized item: { id, source, sourceLabel, kind, title, url, date, summary, meta? }

async function fetchRss(src) {
  const doc = xml.parse(await get(src.url));
  // RSS 2.0
  if (doc.rss) {
    return asArray(doc.rss.channel?.item).map((it) => ({
      title: strip(text(it.title), 200),
      url: text(it.link),
      date: new Date(it.pubDate || it["dc:date"] || Date.now()).toISOString(),
      summary: strip(it.description || it["content:encoded"]),
    }));
  }
  // Atom (Reddit, YouTube, GitHub, many blogs)
  if (doc.feed) {
    return asArray(doc.feed.entry).map((it) => {
      const link = asArray(it.link).find((l) => !l["@rel"] || l["@rel"] === "alternate") ?? asArray(it.link)[0];
      return {
        title: strip(text(it.title), 200),
        url: link?.["@href"] ?? "",
        date: new Date(it.published || it.updated || Date.now()).toISOString(),
        summary: strip(text(it.summary) || text(it.content)),
      };
    });
  }
  throw new Error("Response was not an RSS or Atom feed");
}

async function fetchGithub(src) {
  const repos = await get(
    `https://api.github.com/users/${src.username}/repos?per_page=100&sort=pushed`,
    "json"
  );
  return repos
    .filter((r) => !r.fork && !r.archived && !r.private && !(src.exclude ?? []).includes(r.name))
    .map((r) => ({
      title: r.name,
      url: r.html_url,
      date: r.pushed_at,
      summary: r.description ?? "",
      meta: {
        language: r.language,
        stars: r.stargazers_count,
        topics: r.topics ?? [],
        homepage: r.homepage || null,
        isProject: (r.topics ?? []).includes(src.projectTopic),
      },
    }));
}

async function fetchHackerNews(src) {
  const data = await get(
    `https://hn.algolia.com/api/v1/search_by_date?tags=author_${encodeURIComponent(src.username)}&hitsPerPage=${src.limit ?? 10}`,
    "json"
  );
  return data.hits.map((h) => ({
    title: h.title ?? (h.story_title ? `Re: ${h.story_title}` : "Comment"),
    url: `https://news.ycombinator.com/item?id=${h.objectID}`,
    date: h.created_at,
    summary: strip(h.comment_text ?? h.story_text ?? ""),
  }));
}

const fetchers = { rss: fetchRss, github: fetchGithub, hackernews: fetchHackerNews };

// ── sample rows (preview only, always flagged sample: true) ──
function sampleFor(src) {
  const day = 864e5, now = Date.now();
  const mk = (i, title, summary, meta) => ({
    title, summary, meta,
    url: "#",
    date: new Date(now - (i * 9 + 2) * day).toISOString(),
    sample: true,
  });
  if (src.id === "substack")
    return [
      mk(0, "Sample post: your newest Substack post appears here", "Title, date and the first lines of the post are pulled from your Substack feed automatically."),
      mk(2, "Sample post: an older Substack post", "Posts are sorted newest first and merged with everything else you publish."),
      mk(5, "Sample post: the archive keeps growing on its own", "No copy-pasting. Publish on Substack and the site catches up within hours."),
    ];
  if (src.id === "github")
    return [
      mk(1, "sample-flagship-analysis", "Sample repo. Your public GitHub repos are listed here, newest activity first.", { language: "Python", stars: 0, topics: ["portfolio"], isProject: true }),
      mk(3, "sample-dbt-project", "Sample repo. Tag a repo with the “portfolio” topic to promote it to Projects.", { language: "SQL", stars: 0, topics: [], isProject: false }),
      mk(6, "sample-notebook", "Sample repo.", { language: "Jupyter Notebook", stars: 0, topics: [], isProject: false }),
    ];
  if (src.id === "medium")
    return [mk(8, "Sample post: your Medium posts appear here", "Pulled from your Medium feed alongside Substack.")];
  if (src.kind === "forum")
    return [mk(4, `Sample ${src.label} post`, `Your ${src.label} activity appears here once you add your username in site.config.mjs.`)];
  return [];
}

// ── run ──────────────────────────────────────────────────────
let previous = { items: [], sources: [] };
try {
  previous = JSON.parse(await readFile(OUT, "utf8"));
} catch {}

const runAt = new Date().toISOString();
const health = [];
let items = [];

for (const src of sources) {
  if (!src.enabled) continue; // disabled sources don't appear anywhere on the site
  const base = { id: src.id, label: src.label, kind: src.kind };
  const configured = src.enabled && (src.url || src.username);

  if (!configured) {
    const rows = SAMPLE ? sampleFor(src) : [];
    items.push(...rows.map((r, i) => ({ ...r, id: `${src.id}-sample-${i}`, source: src.id, sourceLabel: src.label, kind: src.kind })));
    health.push({ ...base, status: SAMPLE && rows.length ? "sample" : "not-configured", count: rows.length, fetchedAt: null, newest: rows[0]?.date ?? null, error: null });
    continue;
  }

  try {
    let rows = await fetchers[src.type](src);
    rows = rows
      .filter((r) => r.title && r.url)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, src.limit ?? 10)
      .map((r, i) => ({ ...r, id: `${src.id}-${i}-${r.date}`, source: src.id, sourceLabel: src.label, kind: src.kind }));
    items.push(...rows);
    health.push({ ...base, status: "ok", count: rows.length, fetchedAt: runAt, newest: rows[0]?.date ?? null, error: null });
    console.log(`✓ ${src.label.padEnd(12)} ${rows.length} items`);
  } catch (err) {
    // Fall back to last good data for this source.
    const kept = previous.items.filter((r) => r.source === src.id && !r.sample);
    const prevHealth = previous.sources?.find((s) => s.id === src.id);
    if (SAMPLE && kept.length === 0) {
      const rows = sampleFor(src);
      items.push(...rows.map((r, i) => ({ ...r, id: `${src.id}-sample-${i}`, source: src.id, sourceLabel: src.label, kind: src.kind })));
      health.push({ ...base, status: "sample", count: rows.length, fetchedAt: null, newest: rows[0]?.date ?? null, error: null });
      console.warn(`… ${src.label.padEnd(12)} unreachable, using sample rows`);
      continue;
    }
    items.push(...kept);
    health.push({
      ...base,
      status: "error",
      count: kept.length,
      fetchedAt: prevHealth?.fetchedAt ?? null, // last *successful* fetch
      newest: kept[0]?.date ?? null,
      error: String(err.message ?? err),
    });
    console.warn(`✗ ${src.label.padEnd(12)} ${err.message} (kept ${kept.length} cached items)`);
  }
}

// Manual items (old blog posts, LinkedIn articles…)
items.push(
  ...manualItems.map((m, i) => ({
    id: `manual-${i}`,
    source: m.source,
    sourceLabel: m.sourceLabel,
    kind: m.kind,
    title: m.title,
    url: m.url,
    date: new Date(m.date).toISOString(),
    summary: m.summary ?? "",
  }))
);

items.sort((a, b) => b.date.localeCompare(a.date));

await mkdir(new URL("../src/data/", import.meta.url), { recursive: true });
await writeFile(OUT, JSON.stringify({ generatedAt: runAt, sample: SAMPLE, sources: health, items }, null, 2) + "\n");
console.log(`→ wrote ${items.length} items from ${health.filter((h) => h.status === "ok").length} live sources`);

// Exit 0 even if some sources failed: a partial update beats no update.
