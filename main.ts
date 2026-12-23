// Late because the cat sat on your shoes: one line to your boss.
// Drafts are scored for the specific hostage details the brief
// rewards: warm shoes, the unblinking stare, and the ransom paid.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Draft = { text: string; specific: number; stare: number; ransom: number };

const drafts: Draft[] = [
  { text: "Sorry I am late, my cat would not move off my shoes.", specific: 1, stare: 0, ransom: 0 },
  { text: "Sorry I am late: my cat sat on my shoes and judged me until I fed her twice.", specific: 2, stare: 2, ransom: 3 },
  { text: "Sorry I am late: my cat claimed both my warm shoes, stared without blinking, and released them only for breakfast and my dignity.", specific: 5, stare: 4, ransom: 5 },
];

function score(d: Draft): number {
  return d.specific * 4 + d.stare * 3 + d.ransom * 3 - Math.max(0, d.text.length - 125);
}

function check(line: string): string {
  const text = line.trim();
  if (!text || text.includes("\n")) throw new Error("exactly one line");
  if (text.length >= 160) throw new Error(`too long: ${text.length}/160`);
  if (!/cat/i.test(text) || !/shoes/i.test(text)) throw new Error("cat and shoes are both required");
  if (!/warm shoes/i.test(text)) throw new Error("keep the warm shoes detail");
  if (/--/.test(text)) throw new Error("no double dashes");
  return text;
}

const winner = [...drafts].sort((a, b) => score(b) - score(a))[0];
const line = check(winner.text);

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), line + "\n", "utf8");
console.log(line);
