// Placard from 3026: writes the museum card line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Toaster (c. 2026): A shrine where bread was sacrificed each morning; the family gathered to watch it brown, then argued over who had set the dial to 4.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
