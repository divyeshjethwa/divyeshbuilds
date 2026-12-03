import { assistantConfig } from "./config";

export type ChatMessage = { role: "user" | "assistant"; content: string };

type Result = { ok: true; messages: ChatMessage[] } | { ok: false; error: string };

/**
 * Checks a request body from the open internet. Anyone can POST to the route,
 * not only the chat widget, so nothing about the shape is trusted.
 */
export function validateChat(body: unknown): Result {
  if (typeof body !== "object" || body === null || !("messages" in body)) {
    return { ok: false, error: "Expected a JSON body with a messages array." };
  }
  const raw = (body as { messages: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0) {
    return { ok: false, error: "messages must be a non-empty array." };
  }
  if (raw.length > assistantConfig.maxMessages) {
    return { ok: false, error: "This conversation is too long. Please start a new one." };
  }

  const messages: ChatMessage[] = [];
  for (const [index, item] of raw.entries()) {
    if (typeof item !== "object" || item === null) {
      return { ok: false, error: `Message ${index} is not an object.` };
    }
    const { role, content } = item as { role?: unknown; content?: unknown };
    // Conversations start with the visitor and alternate from there.
    const expected = index % 2 === 0 ? "user" : "assistant";
    if (role !== expected) {
      return { ok: false, error: `Message ${index} should have role "${expected}".` };
    }
    if (typeof content !== "string" || content.trim() === "") {
      return { ok: false, error: `Message ${index} needs text content.` };
    }
    const limit =
      role === "user" ? assistantConfig.maxUserChars : assistantConfig.maxAssistantChars;
    if (content.length > limit) {
      return { ok: false, error: `Message ${index} is too long (limit ${limit} characters).` };
    }
    messages.push({ role: expected, content: content.trim() });
  }

  if (messages[messages.length - 1].role !== "user") {
    return { ok: false, error: "The last message must be from the user." };
  }
  return { ok: true, messages };
}
