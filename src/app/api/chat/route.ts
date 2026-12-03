import { after } from "next/server";
import { getProvider, type FailureKind } from "@/lib/assistant/providers";
import { checkLimit, pruneCounts, visitorIp } from "@/lib/assistant/rate-limit";
import { systemPrompt } from "@/lib/assistant/system-prompt";
import { validateChat } from "@/lib/assistant/validate";

/** Generous for 20 short messages; anything bigger is not from the widget. */
const MAX_BODY_BYTES = 64 * 1024;

function jsonError(status: number, error: string, retryAfter?: number) {
  const headers = new Headers({ "Cache-Control": "no-store" });
  if (retryAfter) headers.set("Retry-After", String(retryAfter));
  return Response.json({ error }, { status, headers });
}

/** "in 25 seconds", "in 4 minutes" or "in 3 hours". */
function waitText(seconds: number) {
  const [count, unit] =
    seconds < 90
      ? [seconds, "second"]
      : seconds < 90 * 60
        ? [Math.ceil(seconds / 60), "minute"]
        : [Math.ceil(seconds / 3600), "hour"];
  return `in ${count} ${unit}${count === 1 ? "" : "s"}`;
}

const failures: Record<FailureKind, [number, string]> = {
  rate_limit: [429, "The assistant is busy right now. Please try again shortly."],
  auth: [500, "The assistant isn't configured correctly."],
  upstream: [502, "The assistant is unavailable right now. Please try again shortly."],
  unknown: [500, "Something went wrong. Please try again."],
};

/**
 * POST /api/chat
 * Body: { messages: [{ role: "user" | "assistant", content: string }, ...] }
 * Returns the assistant's reply as a plain-text stream, chunk by chunk.
 */
export async function POST(request: Request) {
  // Browsers label requests made by other websites' pages. Stop those sites
  // from spending this one's quota through their visitors.
  const from = request.headers.get("sec-fetch-site");
  if (from && from !== "same-origin") return jsonError(403, "This chat only works on its own website.");

  // 1. Read and validate the body. Never trust it: anyone can call this URL.
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return jsonError(413, "Request is too large.");
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return jsonError(400, "Request body must be JSON.");
  }
  const checked = validateChat(body);
  if (!checked.ok) return jsonError(400, checked.error);

  // 2. Pick the model provider. Its API key is read on the server only.
  const provider = getProvider();
  if (!provider.isConfigured()) {
    console.error(`[chat] no API key set for provider "${provider.name}"`);
    return jsonError(500, "The assistant isn't configured yet.");
  }

  // 3. Count this question against the visitor's limits.
  const ip = visitorIp(request);
  if (ip) {
    const limit = await checkLimit(ip);
    if (!limit.ok) {
      const wait = waitText(limit.retryAfter);
      return jsonError(
        429,
        limit.reason === "day"
          ? `You’ve reached today’s question limit. Try again ${wait}, or email Divyesh.`
          : `You’re asking quickly! Try again ${wait}.`,
        limit.retryAfter,
      );
    }
    if (limit.firstToday) after(pruneCounts);
  } else {
    console.error("[chat] no visitor IP, so the visitor limit was skipped");
  }

  // 4. Start the reply. Failures before any text (bad key, rate limit, outage)
  //    become a proper HTTP status. request.signal stops generation, and the
  //    cost, if the visitor leaves mid-answer.
  let chunks: AsyncIterator<string>;
  try {
    chunks = (await provider.start(systemPrompt, checked.messages, request.signal))[
      Symbol.asyncIterator
    ]();
  } catch (error) {
    console.error(`[chat] ${provider.name} request failed`, provider.describe(error));
    const kind = provider.classify(error);
    const [status, message] = failures[kind];
    const wait = kind === "rate_limit" ? provider.retryAfter(error) : null;
    return wait
      ? jsonError(status, `The assistant is busy right now. Try again ${waitText(wait)}.`, wait)
      : jsonError(status, message);
  }

  // 5. Forward the answer text to the browser as it arrives.
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        const { value, done } = await chunks.next();
        if (done) controller.close();
        else controller.enqueue(encoder.encode(value));
      } catch (error) {
        console.error(`[chat] ${provider.name} stream failed`, provider.describe(error));
        controller.error(error);
      }
    },
    async cancel() {
      await chunks.return?.();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      // Ask proxies not to buffer, so words arrive as they're written.
      "X-Accel-Buffering": "no",
    },
  });
}
