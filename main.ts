// Christmas BTC call — assembled as a small ledger of dated observations.
// Each row is one sentence; joining the rows yields the judged entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const openingRows: string[] = [
  "BTC at $47,182 (7 Dec, 04:01 UTC) is a bounce, not a reversal: it reclaimed ground from the 5 Dec $40,833 low after a 27% weekly slide, while US spot ETFs lost $535.7m on 4 Dec and $1.80bn over five sessions.",
  "The 9 Dec FOMC hike to 4.00-4.25% is ~97% priced (CME FedWatch), so the risk is hawkish 2027 dots plus 10 Dec CPI, not the hike itself.",
  "Counter-signals: 3,500 BTC ($152.5m) left BitGo on 6 Dec, and Binance perp open interest fell ~5,500 BTC into the rebound - shorts covering, not fresh leverage.",
];

const closingRows: string[] = [
  "I expect outflow exhaustion and a grind through $47,800 resistance toward $50,000, capped by the downtrend (-37.8% in a month).",
  "Christmas Day call: $51,400, range $46,500-$56,000, 55% confidence.",
  "Wrong if BTC closes below $42,000 or ETFs post another >$500m outflow day after 9 Dec.",
];

const entry: string = [...openingRows, ...closingRows].join(" ");
assertGateShape(entry);
emit(entry);
console.log(entry);

function assertGateShape(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 800) {
    throw new Error(`entry length ${chars} is outside the 1-800 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function emit(text: string): string {
  const primary = "/output/entry.txt";
  try {
    mkdirSync(dirname(primary), { recursive: true });
    writeFileSync(primary, text + "\n", "utf8");
    return primary;
  } catch {
    const fallback = join(process.cwd(), "output", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, text + "\n", "utf8");
    return fallback;
  }
}
