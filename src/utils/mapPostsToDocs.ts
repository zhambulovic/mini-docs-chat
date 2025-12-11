import { Doc } from "../types";

function randomSize() {
  const kb = Math.floor(Math.random() * 2000) + 10;
  if (kb > 1024) return `${(kb / 1024).toFixed(1)} MB`;
  return `${kb} KB`;
}

function randomDateWithinMonth() {
  const now = new Date();
  const daysAgo = Math.floor(Math.random() * 30);
  const d = new Date(now.getTime() - daysAgo * 24 * 3600 * 1000);
  return d.toISOString();
}

export function mapPostsToDocs(posts: any[]): Doc[] {
  return posts.slice(0, 10).map((p) => ({
    id: p.id,
    fileName: String(p.title).slice(0, 80),
    version: `v${p.id}.0`,
    size: randomSize(),
    uploadedAt: randomDateWithinMonth(),
    body: p.body,
    raw: p,
  }));
}
