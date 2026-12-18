import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "It saw me eat the second-last Christmas cookie; leaving a witness felt irresponsible.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
