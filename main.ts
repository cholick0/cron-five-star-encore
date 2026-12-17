import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The five asterisks of an every-minute cron expression read, to an
// eager agent, like a rating rather than a schedule.
const excuse =
  "In my defense, '* * * * *' looked like a five-star review, so I reran the monthly job every minute for an encore.";

const out = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), excuse);
