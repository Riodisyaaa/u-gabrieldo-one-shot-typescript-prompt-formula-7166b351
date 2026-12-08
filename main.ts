import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `You are a senior TypeScript engineer. Build [APP NAME] — [ONE-LINE DESCRIPTION] — with [STACK, e.g. Node 22 + Express + Vitest] in one pass. Follow every rule below; nothing is optional.

RULES: strict TypeScript only (strict: true). No \`any\`, no \`@ts-ignore\`, no \`@ts-expect-error\`, no \`as unknown as\`, no non-null \`!\`. Every function has explicit input and return types; every error path is handled with a typed Result or try/catch that returns a clear message — never throw raw or swallow errors. No TODO, stub, placeholder, or mock code; every feature works end to end.

VERIFY BEFORE YOU CALL IT DONE: run [BUILD CMD], [LINT CMD], and [TEST CMD]. All must pass: \`tsc --noEmit\` with zero errors, lint with zero warnings, every test green, plus a smoke check of the main flow. If any check fails, fix the cause and re-run the whole set — never ship around a failure. Then report: commands run, results, files changed, anything unverified.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`Wrote /output/entry.txt (${FORMULA.length} characters)`);
