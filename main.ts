// main.ts — Doppio poster entry (make.fun).
//
// The entry's evidence is a single X post: the poster image plus the exact
// caption and the account's play code for this competition. The user posts
// from their own phone; this program takes the post's URL from POST.json
// (written after the post is verified) and publishes it as the entry's
// output so the competition harness can read it back.
//
// Run with Node 22: `node main.ts`
// Reads:  POST.json next to this file
// Writes: /output/POST.json (byte-identical copy, verified by read-back)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The post must belong to the entrant's own X account and be a standalone
// status (never a reply): the competition reads engagement from that post.
const EXPECTED_ACCOUNT = "muhammad_nurud";
const POST_FILE = "POST.json";
// The harness reads /output; OUTPUT_DIR only overrides it for local runs.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// https://x.com/<account>/status/<digits> — nothing else is accepted.
const POST_URL_PATTERN =
  /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)(?:[/?#].*)?$/;

function fail(message: string, code = 1): never {
  console.error(`main.ts: ${message}`);
  process.exit(code);
}

function readPostFile(postPath: string): { url: string; text: string } {
  if (!existsSync(postPath)) {
    fail(
      `POST.json not found at ${postPath} — the X post link has not been recorded yet.`,
      2,
    );
  }
  let text: string;
  try {
    text = readFileSync(postPath, "utf8");
  } catch (error) {
    fail(
      `cannot read ${postPath}: ${error instanceof Error ? error.message : String(error)}`,
      2,
    );
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    fail(`POST.json is not valid JSON: ${text.trim().slice(0, 80)}`, 2);
  }
  if (typeof parsed !== "object" || parsed === null || !("url" in parsed)) {
    fail('POST.json must be an object with a "url" field.', 2);
  }
  const url = (parsed as { url: unknown }).url;
  if (typeof url !== "string" || url.length === 0) {
    fail('POST.json "url" must be a non-empty string.', 2);
  }
  return { url, text };
}

function validatePostUrl(url: string): string {
  const match = POST_URL_PATTERN.exec(url.trim());
  if (match === null) {
    fail(`post URL is not an X status URL: ${url}`, 3);
  }
  const [, account, statusId] = match;
  if (account !== EXPECTED_ACCOUNT) {
    fail(`post belongs to @${account}, expected @${EXPECTED_ACCOUNT}.`, 3);
  }
  return statusId;
}

function publish(text: string): string {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const outPath = join(OUTPUT_DIR, POST_FILE);
  writeFileSync(outPath, text, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== text) {
    fail(`verification failed: ${outPath} does not match the source file.`, 4);
  }
  return outPath;
}

function main(): void {
  const repoDir = dirname(fileURLToPath(import.meta.url));
  const postPath = join(repoDir, POST_FILE);
  const { url, text } = readPostFile(postPath);
  const statusId = validatePostUrl(url);
  const outPath = publish(text);
  console.log(
    `Doppio entry ready: post https://x.com/${EXPECTED_ACCOUNT}/status/${statusId}`,
  );
  console.log(`POST.json copied to ${outPath} (${text.length} bytes).`);
}

main();
