// Entry for make.fun bounty u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.
// One line, at most 160 characters. The line is written verbatim
// to entry.txt in the output directory; no trailing newline, so the
// judged text is exactly the line below.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "BTC closes tomorrow at $49,850 as ETF inflows return after the weekend dip and shorts cover into thin Sunday liquidity.");

// 119 characters. Written as a single literal so the output
// is byte-for-byte deterministic across runs.
