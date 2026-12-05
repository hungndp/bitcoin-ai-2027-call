// One Line, 2027: The Bold Bitcoin and AI Call — make.fun bounty entry.
// Writes the one-line 2027 prediction to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Gate: 1-180 UTF-8 characters, one line.
//
// The call (146 chars): by Dec 2027 AI agents hold 1% of all Bitcoin in
// machine wallets — and BTC, $44K after a 25% weekly flush, clears $150K
// because the buyer is no longer human. Grounded Dec 6, 2026: BTC $44,301
// on CoinGecko, -10.8% in 24h, -25.5% over 7 days. The bold claim is
// falsifiable (a 1% machine-wallet share by Dec 2027), the number is a
// threshold ($150K), and the twist lands last: the buyer is no longer human.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is built from three parts so the claim, the price anchor and
// the twist can each be read on their own: the claim states who holds what
// by when, the anchor ties the price call to today's live market, and the
// twist reframes the buyer — agents, not humans — as the last word.
const CLAIM_PART = "By Dec 2027, AI agents hold 1% of all Bitcoin in machine wallets";
const ANCHOR_PART = "BTC, $44K after a 25% flush, clears $150K";
const TWIST_PART = "because the buyer is no longer human.";
const CLAIM_JOIN = "—";

function buildPrediction(): string {
  return [CLAIM_PART, CLAIM_JOIN, ANCHOR_PART, TWIST_PART].join(" ");
}

const LINE = buildPrediction();

// This competition's gate: 1-180 characters, one line, not only whitespace.
// Counted in code points, the way the sealed scorer counts.
const LOW = 1;
const HIGH = 180;

function lengthInChars(text: string): number {
  return [...text].length;
}

function checkGate(text: string): void {
  const size = lengthInChars(text);
  if (size < LOW || size > HIGH) {
    throw new Error(`line is ${size} chars, gate is ${LOW}-${HIGH}`);
  }
  if (text.trim().length === 0 || text.trim() !== text) {
    throw new Error("line must not be blank or padded with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be exactly one line");
  }
  if (text.includes("  ")) {
    throw new Error("line must not contain a double space");
  }
  // The judge's first criterion is the three-way naming: Bitcoin, AI and
  // 2027 must all appear in the line itself, never implied by the filename.
  for (const required of ["Bitcoin", "AI", "2027"]) {
    if (!text.includes(required)) {
      throw new Error(`line must name ${required}`);
    }
  }
}

function describeGate(text: string): string {
  return `${lengthInChars(text)} chars, gate ${LOW}-${HIGH}`;
}

function outDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  checkGate(LINE);
  const dir = outDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE, "utf8");
  const back = readFileSync(file, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt differs from the line");
  }
  console.log(`wrote ${file} (${describeGate(LINE)})`);
}

main();
