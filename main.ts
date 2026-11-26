import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Honest Appliance Error — make.fun entry.
// One line, at most 200 characters: a washing machine telling the
// plain truth about why it stopped.
const ENTRY =
  "ERROR: I stopped mid-spin. The load is one wet towel and three socks, and I cannot balance that. Please rearrange them — I have done all I can.";

// The entry must be exactly one line of 1–200 characters; fail loudly
// rather than writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(
    `Invalid entry: expected one line of 1-200 characters, got ${ENTRY.length} characters.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
