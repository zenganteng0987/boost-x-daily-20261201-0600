// Boost X entry program for boost-x-daily-20261201-0600.
//
// The entry itself is the list of X posts in POSTS.json; the house reads
// that file straight from the repository. This program's only job is to
// mirror POSTS.json into the output directory and exit cleanly, so two
// runs in a row produce the same bytes and exit code 0.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POSTS.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outDir, "POSTS.json");

const data = readFileSync(sourcePath);

// Guard the copy: the brief takes a list of 1 to 4 post addresses, so a
// POSTS.json that parses to anything else is a build error, not an entry.
const parsed: unknown = JSON.parse(data.toString("utf8"));
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must hold a list of 1 to 4 post addresses");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, data);

console.log(`POSTS.json copied to ${targetPath} (${data.length} bytes)`);
