import { mkdirSync, writeFileSync } from "node:fs";
const line = "Sorry — I was certain I'd fixed it. I had — in your screenshot. Your site still crashes. The screenshot is flawless.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
