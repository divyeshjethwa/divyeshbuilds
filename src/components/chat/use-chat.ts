"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { assistantConfig } from "@/lib/assistant/config";
import type { ChatMessage } from "@/lib/assistant/validate";

export type ChatStatus = "idle" | "waiting" | "streaming";

/**
 * The model has no memory, so every request carries the conversation.
 * Trim it to what the server accepts; it must start with the visitor.
 */
function historyFor(messages: ChatMessage[]) {
  let recent = messages.slice(-assistantConfig.maxMessages);
  if (recent[0]?.role === "assistant") recent = recent.slice(1);
  return recent.map(({ role, content }) => ({
    role,
    content: role === "assistant" ? content.slice(0, assistantConfig.maxAssistantChars) : content,
  }));
}

async function errorText(response: Response) {
  try {
    const { error } = (await response.json()) as { error?: unknown };
    if (typeof error === "string") return error;
  } catch {
    // Not JSON, such as a hosting error page.
  }
  return "Something went wrong. Please try again.";
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  // Set while a reply is in flight; also tells a late reply it was replaced.
  const request = useRef<AbortController | null>(null);

  useEffect(() => () => request.current?.abort(), []);

  const run = useCallback(async (conversation: ChatMessage[]) => {
    const controller = new AbortController();
    request.current = controller;
    const current = () => request.current === controller;
    setMessages(conversation);
    setError(null);
    setStatus("waiting");

    let reply = "";
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: historyFor(conversation) }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body) {
        const text = await errorText(response);
        if (current()) setError(text);
        return;
      }
      // Append each piece of text as it arrives.
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { value, done } = await reader.read();
        if (!current()) return;
        reply += done ? decoder.decode() : decoder.decode(value, { stream: true });
        if (reply.trim()) {
          setStatus("streaming");
          setMessages([...conversation, { role: "assistant", content: reply }]);
        }
        if (done) break;
      }
      if (!reply.trim()) setError("No answer came back. Please try again.");
    } catch {
      if (!current()) return;
      // A half answer may mislead, so drop it and offer a retry.
      setMessages(conversation);
      setError("The connection was lost. Please try again.");
    } finally {
      if (current()) {
        request.current = null;
        setStatus("idle");
      }
    }
  }, []);

  const cancel = () => {
    request.current?.abort();
    request.current = null;
    setStatus("idle");
  };

  return {
    messages,
    status,
    error,
    send(text: string) {
      if (request.current) return;
      // A question that failed is replaced, so roles keep alternating.
      const answered = messages.at(-1)?.role === "user" ? messages.slice(0, -1) : messages;
      void run([...answered, { role: "user", content: text }]);
    },
    retry() {
      if (!request.current && messages.at(-1)?.role === "user") void run(messages);
    },
    /** Keeps any text so far. Returns the question if nothing had arrived yet. */
    stop() {
      cancel();
      const last = messages.at(-1);
      if (last?.role !== "user") return null;
      setMessages(messages.slice(0, -1));
      return last.content;
    },
    reset() {
      cancel();
      setMessages([]);
      setError(null);
    },
  };
}
