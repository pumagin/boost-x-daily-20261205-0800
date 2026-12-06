// Boost-X entry program (Node 22+, standard library only).
//
// Reads POSTS.json from this repository's root, checks it is a list of
// 1-4 X post addresses, and writes the same list back out as POSTS.json
// in the output directory. Nothing here is scored: the house reads
// POSTS.json from the repository and the posts themselves from X.
//
// Output directory resolution for MAKEFUN_OUTPUT_DIR:
//   - unset or empty  -> <repo root>/out
//   - absolute path   -> used exactly as given
//   - relative path   -> resolved against the repo root
// The output directory is created if missing and never deleted: the
// grader mounts it as a volume, so removing it breaks the run.
//
// Deterministic: the same input file always produces the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// The repository root is the directory this file lives in.
const ROOT = dirname(fileURLToPath(import.meta.url));

const POSTS_FILE = 'POSTS.json';

// An X post address, as X shows it: x.com or twitter.com, with optional
// www. or mobile. in front, /<handle>/status/<digits> or
// /i/web/status/<digits>, and anything after it (query or fragment) ignored.
const POST_URL =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/\d+|[^/\s]+\/status\/\d+)(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function resolveOutputDir(): string {
  const raw = process.env.MAKEFUN_OUTPUT_DIR;
  if (raw === undefined || raw.trim() === '') {
    return join(ROOT, 'out');
  }
  const value = raw.trim();
  return isAbsolute(value) ? value : resolve(ROOT, value);
}

function loadPosts(): string[] {
  let text: string;
  try {
    text = readFileSync(join(ROOT, POSTS_FILE), 'utf8');
  } catch (err) {
    fail(`could not read ${POSTS_FILE}: ${(err as Error).message}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(text!);
  } catch (err) {
    fail(`${POSTS_FILE} is not valid JSON: ${(err as Error).message}`);
  }

  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    fail(`${POSTS_FILE} must be an object of the form {"posts": [...]}`);
  }
  const posts = (data as Record<string, unknown>).posts;
  if (!Array.isArray(posts)) {
    fail(`${POSTS_FILE} must hold a "posts" array`);
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`${POSTS_FILE} must list 1 to 4 posts, found ${posts.length}`);
  }
  for (let i = 0; i < posts.length; i++) {
    const item = posts[i];
    if (typeof item !== 'string' || !POST_URL.test(item)) {
      fail(
        `${POSTS_FILE} entry ${i + 1} is not an X post address: ${String(item)}`,
      );
    }
  }
  // An address named twice, in any form, is read once by the house, so
  // duplicates are left as written rather than rejected here.
  return posts as string[];
}

const posts = loadPosts();
const outputDir = resolveOutputDir();

// Create the directory if it is missing; never remove anything in it.
mkdirSync(outputDir, { recursive: true });

// One canonical rendering, so repeated runs write identical bytes.
const rendered = JSON.stringify({ posts }, null, 2) + '\n';
writeFileSync(join(outputDir, POSTS_FILE), rendered, 'utf8');
