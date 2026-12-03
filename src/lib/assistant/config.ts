/** Settings for the portfolio assistant. */
export const assistantConfig = {
  /** Which LLM answers. Add an adapter in ./providers to offer another. */
  provider: "groq",
  models: {
    groq: "openai/gpt-oss-120b",
  },
  /**
   * How much the model reasons before answering. Portfolio Q&A is simple,
   * so low keeps the first words quick and stays inside free-tier token limits.
   */
  effort: "low",
  /** Hard cap on one reply (reasoning included). The prompt asks for 2–4 sentences. */
  maxTokens: 2048,
  /** Give up if the model hasn't started replying by then. */
  startTimeoutMs: 20_000,
  /** Questions allowed from one visitor; a day ends at midnight UTC. */
  limits: { perMinute: 3, perDay: 20 },
  /** Longest conversation the route accepts, counting both sides. */
  maxMessages: 11,
  /** Longest single visitor message, in characters. */
  maxUserChars: 1000,
  /** Longest assistant message echoed back by the client, in characters. */
  maxAssistantChars: 4000,
} as const;
