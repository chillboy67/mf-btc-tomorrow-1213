// BTC Tomorrow: The Sharpest One-Line Call.
// Exact close, one catalyst, no hedging.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  'BTC closes tomorrow at $49,850 as ETF inflows return after the weekend dip and shorts cover into thin Sunday liquidity.';

writeFileSync(outDir + '/entry.txt', line);

// Exact level, named catalyst, direction unambiguous.
