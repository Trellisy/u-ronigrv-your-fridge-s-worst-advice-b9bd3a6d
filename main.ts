import { mkdirSync, writeFileSync } from "node:fs";

// Your Fridge's Worst Advice — one line, 1–280 characters.
// Terrible advice from the fridge, in the fridge's own voice, honestly
// trying to help. The twist: leftovers "aged like fine wine" — eat them
// before they peak. Specific and fresh: no milk, crumbs, batteries or wifi.
const LINE =
  "The leftovers have been in here since Tuesday, which means they've aged like fine wine — eat them before they peak.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
