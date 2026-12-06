// ETH tomorrow: sharpest price call
// (make.fun u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0).
// Writes a short forecast (<= 600 chars) to /output/entry.txt.
//
// Snapshot 2026-12-05 16:55 UTC (Binance public klines + CoinGecko):
//   ETH/USDT last 1,293; 24h -16.4%; daily closes Dec 2 1,647 | Dec 3 1,614 |
//   Dec 4 1,414; Dec 5 low 1,243 (12:00 4h bar); 4h closes since then 1,288,
//   1,293. Pre-flush 4h range floor ~1,360-1,390 (Dec 5 00:00-08:00 bars).
//   BTC 42,846 holding a 42,000 floor; ~$3.6B crypto liquidations reported.
// Judge order: 1) call + thesis + concrete invalidation; 2) causal mechanism;
// 3) one view at full strength; 4) checkable invalidation; 5) tight.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 600;

// Refresh 2026-12-05 17:03 UTC: ETH 1,316 (CoinGecko), Binance 16:00 4h bar
// H 1,320 L 1,273 C 1,314; Dec 5 00:00-08:00 4h bars span 1,358-1,429 (the
// shelf price broke from). BTC 43,308 after a third hold of 42,000.
// Pass 2: target first, one causal chain (flush -> held low -> BTC floor ->
// short covering into the shelf), invalidation as an exact checkable close.
// Pass 3 (review), refresh 2026-12-05 18:25 UTC: ETH 1,342 (CoinGecko);
// Binance 4h from 16:00 H 1,379 L 1,273 C 1,339. Target 1,385 is now +3.2%,
// so the stale "+5%" goes, and so does the BTC clause (padding).
// Final refresh 2026-12-06 14:00 UTC: CoinGecko 1,417 (+9.7% 24h); Binance
// 4h lows rising since the flush: 1,311, 1,327, 1,379, 1,388, 1,402; Dec 6
// 12:00 bar H 1,454 C 1,418; Saturday (Dec 5) daily high 1,429. Spot is above
// the old 1,385 target, so the "cover into the shelf" thesis has played out.
// New call: short covering continues, ETH clears and holds Friday's 1,429
// high under today's 1,454 rejection. Invalidation: 4h close below 1,379.
const candidates: string[] = [
  "ETH trades $1,440 tomorrow: five straight higher 4h lows since the $1,243 flush show shorts still covering, so price clears Saturday's $1,429 high and holds it as support under today's $1,454 rejection. Invalidation: a 4h close below $1,379.",
  "ETH trades $1,385 tomorrow: the 16% cascade flushed leveraged longs and the $1,243 low held, so late shorts cover into the $1,358-1,429 shelf it lost Friday. Invalidation: a 4h close below $1,240.",
  "ETH trades $1,385 tomorrow (+5%). A 16% liquidation cascade has already flushed leveraged longs, the $1,243 low held and BTC has defended $42,000 three times, so late shorts cover on thin weekend books and price fills back into the $1,358-1,429 shelf it broke from Friday. Invalidation: a 4h close below $1,240, which would mean the flush has not finished.",
  "ETH closes tomorrow at $1,360, up ~5%. Thesis: the 16% liquidation cascade flushed leveraged longs and the $1,243 low has held two 4h bars, so with BTC defending $42,000 a weekend short-covering bounce runs into the $1,360-1,390 shelf where the breakdown started. Invalidation: any 4h close below $1,240.",
  "ETH $1,200 tomorrow: the bounce off $1,243 is on falling volume, so the low breaks. Invalidation: 4h close above $1,330.",
  "ETH up to $1,330: oversold after a 16% day. Invalidation: below $1,240.",
  "ETH $1,290 flat: weekend chop between $1,243 and $1,330 after the flush. Invalidation: daily close outside that range.",
  "ETH $1,400: shorts crowded below $1,300 get squeezed to Thursday's close. Invalidation: $1,240.",
];

const pick = candidates[0];

function check(t0: string): string {
  const t = t0.trim();
  const n = [...t].length;
  if (n < 1 || n > LIMIT) throw new Error(`length ${n} outside 1..${LIMIT}`);
  return t;
}

const text = check(pick);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
console.log(`${[...text].length} chars: ${text}`);
