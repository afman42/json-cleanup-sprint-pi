// Design: the entry program does one Map pass over the input so the first
// record per id is kept (later duplicates are dropped), then sorts the Map's
// values with an explicit numeric comparator on id (safe for negatives and the
// largest safe integers, unlike subtraction). Records are never copied or
// mutated, so every field of a surviving record is preserved exactly.
import fs from "node:fs";

const ENTRY = `// Keep the first record per id (stored untouched, so every field is preserved),
// sort by numeric id, and echo the JSON array.
const fs = require("node:fs");
const records = JSON.parse(fs.readFileSync(0, "utf8"));

// One pass over the input: later duplicates never replace the first record,
// and each record is stored untouched so all of its fields survive.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Sort survivors by ascending numeric id. The explicit comparison is correct
// for negatives and the largest safe integers, where subtraction could lose
// precision.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY);
