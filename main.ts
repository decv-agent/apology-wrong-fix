import { mkdirSync, writeFileSync } from "node:fs";
const line = "Sorry — I was certain your bug was the error message, so I deleted the error message. Error reports: zero. The crashes now arrive silently, like professionals.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
