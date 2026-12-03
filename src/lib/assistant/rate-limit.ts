import { createHmac } from "node:crypto";
import { assistantConfig } from "./config";
import { blobStore, memoryStore, type CounterStore } from "./counter-store";

export type LimitResult =
  | { ok: true; firstToday: boolean }
  | { ok: false; reason: "minute" | "day"; retryAfter: number };

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const ATTEMPTS = 6;

const dayOf = (now: number) => new Date(now).toISOString().slice(0, 10);

/** The visitor's IP address, or null when the host didn't provide one. */
export function visitorIp(request: Request): string | null {
  const netlify = (globalThis as { Netlify?: { context?: { ip?: string } } }).Netlify;
  // Netlify sets this header itself. x-forwarded-for can be faked, so it's not used.
  const ip = netlify?.context?.ip ?? request.headers.get("x-nf-client-connection-ip");
  return ip || (process.env.NODE_ENV === "production" ? null : "local");
}

/** One home or phone gets a whole block of IPv6 addresses, so count the block. */
function network(ip: string) {
  if (!ip.includes(":") || ip.includes(".")) return ip;
  const [head, tail] = ip.toLowerCase().split("::");
  const start = head ? head.split(":") : [];
  const end = tail ? tail.split(":") : [];
  const gap = tail === undefined ? 0 : Math.max(0, 8 - start.length - end.length);
  const parts = [...start, ...Array<string>(gap).fill("0"), ...end];
  return parts.slice(0, 4).map((part) => part.replace(/^0+(?=.)/, "")).join(":");
}

/** A keyed one-way code that changes daily, so no IP address is ever stored. */
function keyFor(ip: string, now: number) {
  const day = dayOf(now);
  const code = createHmac("sha256", process.env.GROQ_API_KEY ?? "")
    .update(`chat-limit:${day}:${network(ip)}`)
    .digest("hex");
  return `${day}/${code}`;
}

/** Counts one question against a store, retrying if another arrives mid-count. */
export async function countQuestion(ip: string, now: number, store: CounterStore): Promise<LimitResult> {
  const key = keyFor(ip, now);
  const { perMinute, perDay } = assistantConfig.limits;
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    const entry = await store.read(key);
    const times = entry?.times ?? [];
    if (times.length >= perDay) {
      return { ok: false, reason: "day", retryAfter: Math.ceil((DAY - (now % DAY)) / 1000) };
    }
    const recent = times.filter((time) => time > now - MINUTE);
    if (recent.length >= perMinute) {
      const free = recent[recent.length - perMinute] + MINUTE;
      return { ok: false, reason: "minute", retryAfter: Math.max(1, Math.ceil((free - now) / 1000)) };
    }
    if (await store.write(key, [...times, now].sort((a, b) => a - b), entry?.tag ?? null)) {
      return { ok: true, firstToday: entry === null };
    }
    await new Promise((resolve) => setTimeout(resolve, Math.random() * 50));
  }
  // Only a burst of simultaneous questions from one visitor gets here.
  return { ok: false, reason: "minute", retryAfter: 5 };
}

/** Uses Blobs when deployed; falls back to memory so a fault never blocks the chat. */
export async function checkLimit(ip: string, store: CounterStore = deployedStore()): Promise<LimitResult> {
  const now = Date.now();
  try {
    return await countQuestion(ip, now, store);
  } catch (error) {
    console.error("[chat] counter failed, using memory:", error instanceof Error ? error.name : "unknown");
    return countQuestion(ip, now, memoryStore);
  }
}

function deployedStore() {
  return process.env.NODE_ENV === "production" ? blobStore : memoryStore;
}

/** Clears earlier days' counts. Safe to fail: the next day tries again. */
export async function pruneCounts() {
  const today = dayOf(Date.now());
  await Promise.allSettled([deployedStore().prune(today), memoryStore.prune(today)]);
}
