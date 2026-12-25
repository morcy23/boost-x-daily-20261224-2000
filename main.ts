// Boost X entry program.
// Validates POSTS.json (1-4 public X post URLs), then copies it to the
// output directory the grader reads. Standard library only, no network.
// Locally: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const POST_URL = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;

interface PostsFile {
  posts: string[];
}

function loadPosts(): string[] {
  const raw = readFileSync(join(BOT_DIR, "POSTS.json"), "utf8");
  const data = JSON.parse(raw) as PostsFile;
  if (!Array.isArray(data.posts)) {
    throw new Error("POSTS.json must contain a posts array");
  }
  return data.posts;
}

function validate(posts: string[]): { handle: string; id: string; url: string }[] {
  if (posts.length < 1 || posts.length > 4) {
    throw new Error(`expected 1-4 posts, got ${posts.length}`);
  }
  const seen = new Set<string>();
  return posts.map((url) => {
    const match = POST_URL.exec(url.trim());
    if (!match) {
      throw new Error(`not an X post URL: ${url}`);
    }
    const [, , handle, id] = match;
    if (seen.has(id)) {
      throw new Error(`duplicate post id: ${id}`);
    }
    seen.add(id);
    return { handle, id, url: url.trim() };
  });
}

const posts = validate(loadPosts());
mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
console.log(`validated ${posts.length} post(s)`);
