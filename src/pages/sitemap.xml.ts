// sitemap.xml: tells search engines which pages exist. Regenerated on every build.
import { projects } from "../data/projects";
import { site } from "../../site.config.mjs";

export function GET() {
  const paths = ["/", "/activity/", "/resume/", ...projects.map((p) => `/work/${p.slug}/`)];
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((p) => `  <url><loc>${new URL(p, site.url).href}</loc></url>`).join("\n") +
    `\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
