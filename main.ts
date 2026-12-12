import { mkdirSync, writeFileSync } from "node:fs";

// Draft 1 took the human side on lived context but never mentioned
// agents, so the versus went unanswered. Revision: concede what agents
// are great at (testing a thousand screens), then land on the one screen
// that matters — opened one-handed, on a bad day, at 3% battery. The
// specific percentage replaces the vaguer "dying battery".
const message =
  "By late 2027, humans will ship better everyday apps: agents can test a thousand screens, but only humans know which gets opened one-handed, on a bad day, at 3% battery.";

const characters = [...message].length;
if (characters > 180) {
  throw new Error(`message is ${characters} characters, over the 180 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message + "\n", "utf8");
console.log(message);
