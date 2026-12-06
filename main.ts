// Your Alarm Clock's Resignation Letter, In One Line — writes the single line to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dear Sir: After 4,017 mornings of ringing at 6:00 and being silenced by your palm at 6:09, I resign effective tomorrow; my successor, the cold shower, starts Monday. —Your Alarm Clock";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
