// Explain Your Job to Grandma in One Line
// One sentence, 17 words, explaining a penetration tester (ethical hacker)
// so a grandmother both understands it and laughs.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Companies pay me to break into their computers first, before the real burglars find the open window.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
