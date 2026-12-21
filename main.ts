// Santa, at the door, explaining himself to a household that waited up.
import { mkdirSync, writeFileSync } from "node:fs";

function excuseFor(culprit: string, obstacle: string): string {
  return `Sorry I'm late — ${culprit}, and ${obstacle}.`;
}

const line = excuseFor(
  "the reindeer unionised over oat milk",
  "your chimney demanded a two-factor authentication code",
);

if (line.length > 140) throw new Error(`excuse is ${line.length} characters, past 140`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`delivered, eventually (${line.length} characters)`);
