import type { ChatMessage } from "../validate";

/** How the route should report a provider failure to the visitor. */
export type FailureKind = "rate_limit" | "auth" | "upstream" | "unknown";

/**
 * One LLM vendor behind a common shape, so the route never changes when the
 * model does. Each adapter turns its vendor's stream into plain text chunks.
 */
export interface Provider {
  name: string;
  /** True when the API key for this provider is set. */
  isConfigured(): boolean;
  /**
   * Starts a reply. Resolves once the vendor has accepted the request, and
   * rejects before any text if it didn't (bad key, rate limit, outage), so the
   * route can still answer with a proper HTTP status.
   * The returned stream yields answer text only, never reasoning.
   */
  start(
    systemPrompt: string,
    messages: ChatMessage[],
    signal: AbortSignal,
  ): Promise<AsyncIterable<string>>;
  /** Maps a thrown error to a visitor-safe category. */
  classify(error: unknown): FailureKind;
  /** Seconds the vendor asked us to wait, if it said. */
  retryAfter(error: unknown): number | null;
  /** A log line for an error, without secrets or message content. */
  describe(error: unknown): string;
}

/** Shown when a reply was cut off or declined, appended to the text. */
export const notes = {
  truncated: "…",
  declined: "\n\nSorry, I can't help with that one. Feel free to ask about Divyesh's work.",
};
