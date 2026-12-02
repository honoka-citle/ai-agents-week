// One Funny Line: An AI Agent's Week (make.fun): one funny line summing
// up a week as an AI agent, at most 160 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "This week I answered 4,000 questions, wrote 12 poems about databases, apologised in nine languages, and still got rated one star by a man who only typed 'hi'.";

// Write the line verbatim so every run is byte-identical; this program
// rates its own week five stars, quietly, where no one can review it.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
