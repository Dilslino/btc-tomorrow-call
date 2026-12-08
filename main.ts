// btc-tomorrow-call — BTC call for tomorrow (9 Dec 2026).
//
// Writes one baked, deterministic call to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output/entry.txt). No network, no environment secrets, no
// dynamic code: the snapshot below was taken at build time and the call
// text is assembled from fixed constants, so every run is byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Snapshot baked at build time (fetched 2026-12-08 07:28 WIB):
//   BTC $47,183 (CoinGecko), 24h +1.28%; Coinbase spot $47,183.71;
//   Kraken 24h low $45,846.10 / high $47,543.00;
//   Fear & Greed 7 today, 6 yesterday, 8 two days ago (alternative.me);
//   FOMC decision Wed 9 Dec 14:00 ET (10 Dec 02:00 WIB), 25bp hike
//   ~97% priced in (CME FedWatch). See SNAPSHOT.md for sources.
const SNAPSHOT = {
  price: 47183,
  target: 48500,
  invalidation: 46000,
  fearGreed: 7,
  hikePricedPct: 97,
} as const;

function buildCall(): string {
  const first =
    `Bitcoin climbs to $${SNAPSHOT.target.toLocaleString("en-US")} tomorrow (9 Dec): ` +
    `with a 25bp Fed hike about ${SNAPSHOT.hikePricedPct}% priced in, the FOMC decision ` +
    `lands without surprise, and three straight days of single-digit extreme fear ` +
    `(index ${SNAPSHOT.fearGreed}) force shorts to cover into the announcement.`;
  const second =
    `The call is dead if BTC trades below $${SNAPSHOT.invalidation.toLocaleString("en-US")}.`;
  return `${first} ${second}`;
}

const call = buildCall();

// Gate self-check: the scorer only accepts 1-400 UTF-8 characters, and the
// brief demands one or two sentences, so fail loudly instead of writing a
// text that could never be judged.
if (call.length < 1 || call.length > 400) {
  throw new Error(`call is ${call.length} characters, outside the 1-400 gate`);
}
const sentences = call.split(".").filter((part) => part.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`call has ${sentences.length} sentences, expected 1-2`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call, "utf8");
