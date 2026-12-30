import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 280;
const SENTENCE_ENDINGS = [".", "!", "?"];

const opening = "Sorry, I saw you";
const mirrorScene =
  "but my left mirror was showing a lady wrestling a stroller and a grocery bag of oranges";
const closing =
  "and by the time she won I was already chasing the green light like it owed me rent";

function buildSentence(): string {
  const parts = [opening, mirrorScene, closing];
  return `${parts.join(", ")}.`;
}

function countSentenceEndings(text: string): number {
  let count = 0;
  for (const character of text) {
    if (SENTENCE_ENDINGS.includes(character)) {
      count += 1;
    }
  }
  return count;
}

function validateSentence(sentence: string): void {
  if (sentence.length < MIN_LENGTH || sentence.length > MAX_LENGTH) {
    throw new Error(
      `Sentence must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${sentence.length}.`,
    );
  }
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("Sentence must be exactly one line.");
  }
  if (sentence.trim() !== sentence) {
    throw new Error("Sentence must not have leading or trailing whitespace.");
  }
  if (countSentenceEndings(sentence) !== 1) {
    throw new Error("Sentence must contain exactly one sentence ending.");
  }
  if (!SENTENCE_ENDINGS.includes(sentence.at(-1) ?? "")) {
    throw new Error("Sentence must end with sentence punctuation.");
  }
}

function main(): void {
  const sentence = buildSentence();
  validateSentence(sentence);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${sentence}\n`, "utf8");
  console.log(sentence);
}

main();
