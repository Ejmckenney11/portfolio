// ─────────────────────────────────────────────────────────────
// site.config.mjs — the ONE file you edit to change what the site pulls in.
//
// Every source below is fetched automatically by scripts/fetch-feeds.mjs
// (locally with `npm run feeds`, and on a schedule by GitHub Actions).
// To add a forum or blog: copy a block, change the fields, set enabled: true.
//
// kind   → which filter it appears under on the site: "writing" | "code" | "forum"
// type   → how it's fetched:
//            "rss"        any RSS/Atom feed (Substack, Medium, dev.to, Reddit, YouTube…)
//            "github"     your public repos via the GitHub API
//            "hackernews" your Hacker News submissions + comments
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Elijah McKenney",
  url: "https://www.elijahmckenney.com",
  email: "elijahdmi365@gmail.com",
  location: "Cincinnati, OH",
  links: {
    github: "https://github.com/Ejmckenney11",
    linkedin: "https://www.linkedin.com/in/elijah-mckenney-aa6394208/",
    substack: "https://elijahjmckenney.substack.com",
  },
};

// Visitor stats (free, no cookies, no consent banner needed).
// 1. Sign up at https://www.goatcounter.com  2. Pick a code, e.g. "elijahmckenney"
// 3. Put that code here. Leave "" to turn stats off.
export const analytics = { goatcounter: "" };

export const sources = [
  {
    id: "substack",
    label: "Substack",
    kind: "writing",
    type: "rss",
    // Every Substack publishes a feed at <your-substack-url>/feed
    url: "https://elijahjmckenney.substack.com/feed",
    enabled: true,
    limit: 20,
  },
  {
    id: "github",
    label: "GitHub",
    kind: "code",
    type: "github",
    username: "Ejmckenney11",
    // Repos tagged with this topic on GitHub are promoted to "Projects".
    // (Repo page → ⚙ next to About → Topics → add "portfolio")
    projectTopic: "portfolio",
    // Repos to keep off the site (exact names). Remove a name to show it again.
    exclude: ["Governed_ML_Systems", "Atliq-Hotel-Data-Analysis"],
    enabled: true,
    limit: 12,
  },
  // ── Forums: templates, off until you fill one in and set enabled: true ──
  {
    id: "hackernews",
    label: "Hacker News",
    kind: "forum",
    type: "hackernews",
    username: "", // ← your HN username
    enabled: false,
    limit: 10,
  },
  {
    id: "devto",
    label: "dev.to",
    kind: "forum",
    type: "rss",
    url: "", // ← "https://dev.to/feed/YOUR_NAME"
    enabled: false,
    limit: 10,
  },
];

// Posts that live somewhere without a feed (old Wix blog, LinkedIn articles…).
// They're merged into the feed exactly like fetched items.
export const manualItems = [
  // Example:
  // {
  //   source: "linkedin", sourceLabel: "LinkedIn", kind: "writing",
  //   title: "Post title", url: "https://…", date: "2026-01-15", summary: "",
  // },
];

// How old a successful fetch can be before the health panel flags it.
export const freshness = { warnAfterHours: 30 };
