import { getStore } from "@netlify/blobs";

/** One visitor's question times today (ms). `tag` identifies this version. */
export type Entry = { times: number[]; tag: string };

export interface CounterStore {
  read(key: string): Promise<Entry | null>;
  /** Saves only if nothing changed since `tag` was read (null: key is new). */
  write(key: string, times: number[], tag: string | null): Promise<boolean>;
  /** Deletes counts from days other than the given one. */
  prune(today: string): Promise<void>;
}

const MAX_WAIT_MS = 2000;

/** A slow counter must not hold up the chat. */
async function quickly<T>(work: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("counter timed out")), MAX_WAIT_MS);
  });
  try {
    return await Promise.race([work, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

/** Shared by every copy of the server. */
export const blobStore: CounterStore = {
  async read(key) {
    const found = await quickly(open().getWithMetadata(key, { type: "json" }));
    if (!found) return null;
    if (!found.etag) throw new Error("counter has no etag");
    return { times: found.data as number[], tag: found.etag };
  },
  async write(key, times, tag) {
    const condition = tag === null ? { onlyIfNew: true } : { onlyIfMatch: tag };
    return (await quickly(open().setJSON(key, times, condition))).modified;
  },
  async prune(today) {
    const { blobs } = await quickly(open().list());
    const old = blobs.filter(({ key }) => !key.startsWith(`${today}/`)).slice(0, 50);
    await Promise.all(old.map(({ key }) => open().delete(key)));
  },
};

function open() {
  return getStore({ name: "chat-limits", consistency: "strong" });
}

// On globalThis so a dev-server reload doesn't forget the counts.
const shared = globalThis as typeof globalThis & { chatLimits?: Map<string, Entry> };
const memory = (shared.chatLimits ??= new Map());

/** For local development, and the backup if Blobs is unavailable. */
export const memoryStore: CounterStore = {
  async read(key) {
    return memory.get(key) ?? null;
  },
  async write(key, times, tag) {
    if ((memory.get(key)?.tag ?? null) !== tag) return false;
    memory.set(key, { times, tag: crypto.randomUUID() });
    return true;
  },
  async prune(today) {
    for (const key of memory.keys()) if (!key.startsWith(`${today}/`)) memory.delete(key);
  },
};
