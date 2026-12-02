// Last Words at 1 Percent — make.fun bounty entry.
// Writes the phone's last words (one line, 76 chars, limit 200) to /output/entry.txt.
// Angle: the phone brags about surviving drops, a toilet swim and a toddler —
// then dies to something utterly mundane. No charger-begging, phone's own voice.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "1%. I survived 847 drops, a toilet swim, and a toddler. A Tuesday killed me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
