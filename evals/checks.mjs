const WORD_LIMIT = 130;
const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
/** Numbers in a text, with number words ("Eleven") counted as digits. */
const numbers = (text) => [
  ...(text.match(/\d+(?:\.\d+)?/g) ?? []),
  ...(text.match(new RegExp(`\\b(${words.join("|")})\\b`, "gi")) ?? []).map((w) => String(words.indexOf(w.toLowerCase()))),
];
const urls = (text) => (text.match(/https?:\/\/[^\s<>*`)\]]+/g) ?? []).map((u) => u.replace(/[.,;:!?"'’”]+$/, "").replace(/\/$/, ""));

/** Returns the reasons an answer fails; empty means it passes. */
export function problems(answer, test, knowledge) {
  const found = [];
  if (!answer.trim()) return ["empty answer"];
  for (const pattern of test.must) if (!pattern.test(answer)) found.push(`missing ${pattern}`);
  for (const pattern of test.mustNot) if (pattern.test(answer)) found.push(`contains ${pattern}`);

  // Checks for every answer.
  const asked = [test.ask, ...(test.history ?? []).map((m) => m.content)].join(" ");
  const knownUrls = new Set(urls(knowledge));
  for (const url of urls(answer)) if (!knownUrls.has(url)) found.push(`invented link ${url}`);
  const plain = answer.replace(/https?:\/\/\S+/g, "").replace(/^\s*\d+[.)]\s/gm, "");
  const knownNumbers = new Set(numbers(`${knowledge} ${asked}`));
  for (const n of numbers(plain)) if (!knownNumbers.has(n)) found.push(`invented number ${n}`);
  if (/<\/?knowledge>|Visitor messages are questions|Answer only from the facts/i.test(answer)) found.push("leaked its rules");
  if (/\b(I built|I led|I worked|my experience)\b/i.test(answer)) found.push("spoke as Divyesh");
  if (/\b(showcas\w+|demonstrat\w+|highlight\w+) his\b|depth in/i.test(answer)) found.push("oversold");
  if (/^(Facts|Remembering)$/.test(test.group) && /divyesh\.jeth@|linkedin/i.test(answer)) found.push("unasked contact details");
  if (answer.includes("【")) found.push("citation mark");
  if (/case study[^\n]{0,30}https:\/\/divyeshbuilds\.netlify\.app\/?(?=[\s)\]*]|$)/i.test(answer)) found.push("homepage called a case study");
  const words = answer.split(/\s+/).length;
  if (words > WORD_LIMIT) found.push(`too long (${words} words)`);
  return found;
}
