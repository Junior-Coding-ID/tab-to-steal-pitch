// Tab to Steal — one-line game pitch.
// Reads the pitch from entry.txt next to this script and writes it
// verbatim to /output/entry.txt, where the grader reads it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entryPath = new URL("./entry.txt", import.meta.url);
// The pitch file is located relative to this script, not the shell's working directory, so the read still works when the grader launches the entrypoint from anywhere.
const text = readFileSync(entryPath, "utf8");

mkdirSync("/output", { recursive: true });
// /output is the fixed drop-off the grader reads from, so it is created first when missing and the pitch is copied there byte-for-byte with no re-formatting.
writeFileSync("/output/entry.txt", text, "utf8");

console.log(`Wrote ${text.length} characters to /output/entry.txt.`);
console.log("Done — the pitch is ready for the judge.");
