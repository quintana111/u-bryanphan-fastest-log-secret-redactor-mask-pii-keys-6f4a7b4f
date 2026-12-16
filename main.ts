import * as fs from "node:fs";

const KEY_RE = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARD_RE = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const names = fs.readdirSync(inputDir).filter((n) => n.endsWith(".in"));
if (names.length !== 1) throw new Error("expected exactly one .in file in /input");
const id = names[0].slice(0, -3);

const buf = fs.readFileSync(`${inputDir}/${names[0]}`);
let text = buf.toString("latin1");

if (text.includes("_")) {
  text = text.replace(KEY_RE, "[KEY]");
}
if (text.includes("@")) {
  text = text.replace(EMAIL_RE, "[EMAIL]");
}
if (/\d/.test(text)) {
  text = text.replace(CARD_RE, "[CARD]");
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(`${outputDir}/${id}.out`, Buffer.from(text, "latin1"));
