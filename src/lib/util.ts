// Relative links, so the built site works at a domain root, in a subfolder,
// or opened from a preview host. rel("/work/x/", "/") → "../../"
export function rel(from: string, to: string): string {
  const depth = from.replace(/^\/|\/$/g, "").split("/").filter(Boolean).length;
  const up = depth ? "../".repeat(depth) : "./";
  const target = to.replace(/^\//, "");
  return (up + target) || "./";
}

export function fmtDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export type SourceHealth = {
  id: string; label: string; kind: string; status: string;
  count: number; fetchedAt: string | null; newest: string | null; error: string | null;
};

// A successful fetch that's too old is "stale": the pipeline itself has stopped.
export function statusOf(s: SourceHealth, warnAfterHours: number, now = Date.now()): string {
  if (s.status === "ok" && s.fetchedAt && now - Date.parse(s.fetchedAt) > warnAfterHours * 36e5) return "stale";
  return s.status;
}

export const statusWord: Record<string, string> = {
  ok: "Live",
  stale: "Stale",
  error: "Failed, showing last good data",
  sample: "Sample data",
  "not-configured": "Not set up",
};

export const kindLabel: Record<string, string> = {
  writing: "Writing",
  code: "Code",
  forum: "Forums",
};
