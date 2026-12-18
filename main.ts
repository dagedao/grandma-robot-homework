// Explaining an AI job to Grandma, in her language: homework.
// The robot is fast; checking it did not copy the answers is the real job.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Grandma, I teach a very fast robot to do homework, then spend all day checking it didn't just copy the answers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
