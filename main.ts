import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, the phone's own last words at 1% battery.
// Angle: the phone speaks as the alarm clock it has been for years,
// quitting on its final percent instead of begging for the charger.
const LINE =
  "My last act as your 6 a.m. alarm: I quit. Three years of early mornings, and I never once got to sleep in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The sealed scorer only accepts 1 to 200 characters: refuse to emit an
// invalid entry rather than silently shipping one the judge never sees.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`Entry is ${LINE.length} characters; the limit is 1 to 200.`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
