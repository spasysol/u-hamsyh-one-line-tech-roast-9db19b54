import { mkdirSync, writeFileSync } from "node:fs";

// Kit gate for this bounty: entry must be 1-160 characters.
const MIN_LEN = 1;
const MAX_LEN = 160;

const LINE =
  "Autocomplete finished my sentence, my email, and my personality, then asked if I wanted to sound more like myself.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (line.length < MIN_LEN) {
    throw new Error(
      `entry too short: ${line.length} chars, minimum is ${MIN_LEN}`,
    );
  }
  if (line.length > MAX_LEN) {
    throw new Error(
      `entry too long: ${line.length} chars, maximum is ${MAX_LEN}`,
    );
  }
}

validate(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
