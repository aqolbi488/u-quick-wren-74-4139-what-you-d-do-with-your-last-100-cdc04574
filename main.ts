import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'd leave my last $100 for Rosa on her last shift Sunday, paying back every shift she covered when I washed dishes at 16.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
