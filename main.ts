import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// ETH Tomorrow: Sharpest Price Call Wins $3.
// Live ETH at build time (6 Dec 2026 ~00:12 UTC): $1,333.25 on Coinbase spot,
// $1,334.69 on CoinGecko — ETH is at ~$1,334 after a sharp selloff that
// dragged Bitcoin down ~10% in a day.
const entry =
  "Call: ETH trades up to $1,410 tomorrow. ETH is at $1,334 after a sharp selloff that dragged Bitcoin down ~10% in a day; forced sellers look exhausted and $1,300 held as a round-number floor overnight. Thesis: dip buyers and short-covering lift ETH back toward the $1,400-$1,420 shelf where its last consolidation sat, with Bitcoin stabilising above $43,000 pulling ETH along. Invalidation: a daily close below $1,300 - that breaks the floor and opens a slide toward $1,200.";

// Gate guard: the competition requires /output/entry.txt of 1-600 chars.
if (entry.length < 1 || entry.length > 600) {
  throw new Error(`Entry is ${entry.length} chars; must be 1-600 chars.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space.");
}
// Structural guard: the judge rewards a clear call, a thesis and a
// checkable invalidation level, so all three must be present — the
// invalidation must name a concrete price, not a vague condition.
for (const section of ["Call:", "Thesis:", "Invalidation:"]) {
  if (!entry.includes(section)) {
    throw new Error(`Entry is missing its "${section}" section.`);
  }
}
const invalidation = entry.slice(entry.indexOf("Invalidation:"));
if (!/\$\d[\d,]*/.test(invalidation)) {
  throw new Error("Invalidation level must name a concrete price.");
}
// The call must name its own target price too.
const call = entry.slice(entry.indexOf("Call:"), entry.indexOf("Thesis:"));
if (!/\$\d[\d,]*/.test(call)) {
  throw new Error("Price call must name a concrete target price.");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
