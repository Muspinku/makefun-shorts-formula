// make.fun bounty entry: "Best AI Shorts Formula — Lock Hook, Caption & Retention"
// Slug: u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
// Writes the formula entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "HOOK 0-2s: alarm 06:00, balance hidden, 'My AI farmed while I slept, look!' CAP: word-by-word, bold white, yellow $/time, low. BEATS 0-6 alarm,6-18 02:00/03:30/05:00,18-24 fail=rehook,24-30 payoff+Q tomorrow. TOOLS: CapCut+Runway, ElevenLabs, 1080x1920/30fps. LOCKS: same 3/ep.";

export const ENTRY_CAP = 280;

export const OUTPUT_FILE = "entry.txt";

// Every section the judge brief requires: hook template, caption system,
// retention beat map, tool chain, applied to the example Short, and the
// three locks carried across episodes.
export const REQUIRED_SECTIONS = ["HOOK", "CAP:", "BEATS", "TOOLS:", "LOCKS:"];

export function validateEntry(entry: string): void {
  if (typeof entry !== "string") {
    throw new Error("Entry must be a string.");
  }
  if (entry.trim().length === 0) {
    throw new Error("Entry must not be empty or whitespace only.");
  }
  if (entry.length > ENTRY_CAP) {
    throw new Error(
      `Entry is ${entry.length} characters, over the ${ENTRY_CAP}-character cap.`,
    );
  }
  if (Buffer.byteLength(entry, "utf8") > ENTRY_CAP) {
    throw new Error(
      `Entry is ${Buffer.byteLength(entry, "utf8")} bytes, over the ${ENTRY_CAP}-byte cap.`,
    );
  }
  if (entry !== entry.trim()) {
    throw new Error("Entry must not start or end with whitespace.");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be a single line with no newline characters.");
  }
  if (!/[A-Za-z]/.test(entry)) {
    throw new Error("Entry must contain at least one letter.");
  }
  if (/[^\x00-\x7F]/.test(entry)) {
    throw new Error(
      "Entry must be ASCII only so character count equals byte count.",
    );
  }
  if (/  /.test(entry)) {
    throw new Error("Entry must not contain double spaces.");
  }
  for (const section of REQUIRED_SECTIONS) {
    if (!entry.includes(section)) {
      throw new Error(`Entry must contain the ${section} section.`);
    }
  }
  // Sections must appear in judge-brief order: hook, caption, beats,
  // tools, then locks — so the formula reads as a rerunnable workflow.
  let lastIndex = -1;
  for (const section of REQUIRED_SECTIONS) {
    const index = entry.indexOf(section);
    if (index <= lastIndex) {
      throw new Error(
        `Sections must appear in order: ${REQUIRED_SECTIONS.join(" ")}.`,
      );
    }
    lastIndex = index;
  }
  // Retention map must name its re-hook point and its loop payoff
  // (judge criterion 4), not just list the beats.
  if (!entry.includes("rehook")) {
    throw new Error("Entry must name a re-hook point in the retention map.");
  }
  if (!entry.includes("payoff")) {
    throw new Error("Entry must name the loop payoff in the final beat.");
  }
  // The example Short's beats must all be present: alarm, the three agent
  // timestamps, the failure beat, and the payoff + tomorrow question.
  for (const beat of ["06:00", "02:00", "03:30", "05:00", "tomorrow"]) {
    if (!entry.includes(beat)) {
      throw new Error(`Entry must contain the example beat ${beat}.`);
    }
  }
  if (/https?:\/\/|www\./i.test(entry)) {
    throw new Error("Entry must not contain a link.");
  }
  if (/\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b|\b0x[0-9a-fA-F]{40}\b/.test(entry)) {
    throw new Error("Entry must not contain a wallet address.");
  }
}

export function writeEntry(entry: string): string {
  validateEntry(entry);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_FILE);
  writeFileSync(outPath, entry, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== entry) {
    throw new Error("Round-trip verification failed: entry.txt content differs.");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(entry, "utf8")) {
    throw new Error("Round-trip verification failed: byte length differs.");
  }
  return outPath;
}

const outPath = writeEntry(ENTRY);
console.log(
  `Wrote ${ENTRY.length} characters (${Buffer.byteLength(ENTRY, "utf8")} bytes) to ${outPath}`,
);
