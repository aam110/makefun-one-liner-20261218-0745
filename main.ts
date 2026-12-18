// Self-Incriminating Bug Lines — one funny bug-report subject line.
// The reporter filed this against the calendar, yet every step in the
// line is something the reporter personally did: creating the event,
// setting its reminders, and inviting the very boss it was hiding from.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "BUG: Calendar invited my boss to 'Fake Sick Day (Do Not Tell Boss)' — I created it, set 3 reminders, and added him so he'd see I was busy.";

// 138 characters: inside the 1-200 gate, readable in one breath, and
// the turn ("so he'd see I was busy") lands on the final words.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
