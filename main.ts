// The One-Sentence Office Joke-Off — u-pucuys-the-one-sentence-office-joke-off-58c79c87
// Writes the joke to /output/entry.txt and prints it to stdout.
// Gate: UTF-8 text, 1-199 characters, exactly one sentence. Judge weighs:
// plainly office life, then a genuine laugh via a surprising turn, then
// originality, then clarity, then economy of words.
const ENTRY =
  "Our office plants get a watering rota, a group chat, and quarterly performance reviews — more management than my team has seen all year.";

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
