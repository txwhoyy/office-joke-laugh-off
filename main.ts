import { mkdirSync, writeFileSync } from "node:fs";

// One-line office joke for the One-Line Office Joke Laugh-Off.
// A first-person confession built on a real office mechanism: asking for a
// raise gets answered not with money, but with a meeting about your attitude
// — a meeting that then gets rescheduled twice, so the answer is always
// coming and never arrives.
const joke =
  "I asked my manager for a raise; he booked a meeting to discuss my attitude, then moved the meeting twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke + "\n", "utf8");
console.log(`Wrote ${joke.length} characters to /output/entry.txt`);
