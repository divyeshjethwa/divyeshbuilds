import OpenAI from "openai";

import { assistantConfig } from "../config";
import { notes, type Provider } from "./types";

/**
 * Groq speaks the OpenAI Chat Completions format, so the official `openai`
 * SDK works by pointing it at Groq's base URL.
 * Docs: https://console.groq.com/docs/openai
 */
const GROQ_BASE_URL = "https://api.groq.com/openai/v1";

export const groq: Provider = {
  name: "groq",

  isConfigured: () => Boolean(process.env.GROQ_API_KEY),

  async start(systemPrompt, messages, signal) {
    const client = new OpenAI({
      apiKey: process.env.GROQ_API_KEY,
      baseURL: GROQ_BASE_URL,
      // The SDK retries quietly by default, which left visitors waiting ~19s
      // for a "busy" message. Fail at once; the widget offers a retry.
      maxRetries: 0,
      timeout: assistantConfig.startTimeoutMs,
    });
    const params = {
      model: assistantConfig.models.groq,
      stream: true as const,
      max_completion_tokens: assistantConfig.maxTokens,
      // gpt-oss is a reasoning model; low effort keeps replies fast and cheap.
      reasoning_effort: assistantConfig.effort,
      // Groq-specific: leave the model's reasoning out of the response,
      // so only the answer reaches the visitor.
      include_reasoning: false,
      // OpenAI format: the system prompt is the first message.
      messages: [{ role: "system" as const, content: systemPrompt }, ...messages],
    };
    // `create` waits for the response headers, so a 401 or 429 throws here,
    // before the route has sent anything to the browser.
    const stream = await client.chat.completions.create(params, { signal });
    return withoutCitations(textOf(stream));
  },

  classify(error) {
    if (error instanceof OpenAI.RateLimitError) return "rate_limit";
    if (error instanceof OpenAI.AuthenticationError || error instanceof OpenAI.PermissionDeniedError) {
      return "auth";
    }
    if (error instanceof OpenAI.APIError) return "upstream";
    return "unknown";
  },

  retryAfter(error) {
    if (!(error instanceof OpenAI.APIError)) return null;
    const seconds = Number(error.headers?.get("retry-after"));
    return seconds > 0 ? Math.ceil(seconds) : null;
  },

  describe(error) {
    if (error instanceof OpenAI.APIError) return `${error.status ?? "?"} ${error.name}`;
    return error instanceof Error ? error.name : "unknown error";
  },
};

/**
 * gpt-oss sometimes adds citation marks like 【source】 that point nowhere.
 * Drops them as text streams past, keeping a link if the mark holds one.
 */
export async function* withoutCitations(pieces: AsyncIterable<string>) {
  let held = "";
  for await (const piece of pieces) {
    const text = (held + piece).replace(/【([^】]*)】/g, (_, inner: string) => {
      const link = /https?:\/\/[^\s†]+/.exec(inner)?.[0];
      return link ? ` (${link})` : "";
    });
    // Hold back an unfinished mark until the rest arrives.
    const start = text.indexOf("【");
    const ready = start === -1 ? text : text.slice(0, start);
    held = start === -1 ? "" : text.slice(start);
    if (ready) yield ready;
  }
}

/** Groq reports usage on the last chunk under `x_groq`. */
type GroqChunk = OpenAI.ChatCompletionChunk & {
  x_groq?: { usage?: { prompt_tokens?: number; completion_tokens?: number } };
};

async function* textOf(stream: AsyncIterable<OpenAI.ChatCompletionChunk>) {
  let finish: string | null = null;
  let usage: { prompt_tokens?: number; completion_tokens?: number } | undefined;
  for await (const chunk of stream as AsyncIterable<GroqChunk>) {
    const choice = chunk.choices[0];
    if (choice?.delta?.content) yield choice.delta.content;
    if (choice?.finish_reason) finish = choice.finish_reason;
    usage = chunk.x_groq?.usage ?? chunk.usage ?? usage;
  }
  // Token counts only, never message content.
  console.log(
    `[chat] groq ${assistantConfig.models.groq} finish=${finish} ` +
      `in=${usage?.prompt_tokens ?? "?"} out=${usage?.completion_tokens ?? "?"}`,
  );
  if (finish === "length") yield notes.truncated;
  if (finish === "content_filter") yield notes.declined;
}
