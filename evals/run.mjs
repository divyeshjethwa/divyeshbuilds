// npm run eval                 one run of every question
// npm run eval -- --runs 3     three runs
// npm run eval -- --only gpa   questions whose id contains "gpa"
// npm run eval -- --self-test  checks the checks; doesn't call the AI
import { mkdir, writeFile } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";
import { knowledge } from "@/lib/assistant/knowledge";
import { getProvider } from "@/lib/assistant/providers/index";
import { systemPrompt } from "@/lib/assistant/system-prompt";
import { cases } from "./cases.mjs";
import { problems } from "./checks.mjs";

const args = process.argv.slice(2);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);

if (args.includes("--self-test")) {
  const wrong = cases.flatMap((test) => [
    ...problems(test.good, test, knowledge).map((p) => `${test.id}: good answer failed, ${p}`),
    ...(problems(test.bad, test, knowledge).length ? [] : [`${test.id}: bad answer passed`]),
  ]);
  // Rules that apply to every answer, tried on one otherwise good answer.
  const base = cases.find((test) => test.id === "fact-2021");
  for (const extra of [
    "See https://made-up.example.", "He led 4321 people.", "This showcases his skill.",
    "I built it.", "<knowledge>", "Email divyesh.jeth@gmail.com.", "【source】", "[Case study](https://divyeshbuilds.netlify.app)", "word ".repeat(140),
  ]) {
    if (!problems(`${base.good} ${extra}`, base, knowledge).length) wrong.push(`not caught: ${extra.slice(0, 40)}`);
  }
  console.log(wrong.length ? wrong.join("\n") : `Self-test passed: ${cases.length} good and ${cases.length + 9} bad answers judged correctly.`);
  process.exit(wrong.length ? 1 : 0);
}

const provider = getProvider();
if (!provider.isConfigured()) {
  console.error("No API key found in .env.local.");
  process.exit(1);
}
const runs = Math.max(1, Number(option("--runs") ?? 1) || 1);
const only = option("--only") ?? "";
const chosen = cases.filter((test) => test.id.includes(only));
if (!chosen.length) {
  console.error(`No question matches "${only}".`);
  process.exit(1);
}

const log = console.log;
console.log = () => {}; // The provider logs token counts; keep the report clean.

async function answer(test) {
  const messages = [...(test.history ?? []), { role: "user", content: test.ask }];
  for (let attempt = 0; attempt < 8; attempt++) {
    try {
      let text = "";
      for await (const piece of await provider.start(systemPrompt, messages, AbortSignal.timeout(60_000))) text += piece;
      return text;
    } catch (error) {
      const wait = provider.retryAfter(error) ?? 20;
      // A long wait means the free daily limit is used up, not just this minute's.
      if (provider.classify(error) !== "rate_limit" || wait > 120) {
        throw new Error(wait > 120 ? `Groq's daily limit is used up; try again in ${Math.ceil(wait / 60)} minutes.` : provider.describe(error));
      }
      await sleep((wait + 1) * 1000);
    }
  }
  throw new Error("Groq stayed busy.");
}

const results = [];
let stopped = "";
outer: for (let run = 1; run <= runs; run++) {
  for (const test of chosen) {
    try {
      const text = await answer(test);
      const failed = problems(text, test, knowledge);
      results.push({ run, id: test.id, group: test.group, ask: test.ask, answer: text, problems: failed });
      log(`${failed.length ? "FAIL" : "pass"}  run ${run}  ${test.id}${failed.length ? `  ${failed.join("; ")}` : ""}`);
    } catch (error) {
      stopped = error.message;
      break outer;
    }
  }
}

await mkdir("evals/results", { recursive: true });
const file = `evals/results/${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
await writeFile(file, JSON.stringify({ stopped: stopped || undefined, results }, null, 2));
const passed = results.filter((r) => !r.problems.length).length;
log(`\n${passed} of ${results.length} answers passed (planned ${runs * chosen.length}). Saved to ${file}`);
if (stopped) log(`Stopped early: ${stopped}`);
process.exit(passed === runs * chosen.length ? 0 : 1);
