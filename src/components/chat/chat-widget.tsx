"use client";

import { ArrowUp, MessageCircle, RotateCcw, Square, X } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { site } from "@/content/site";
import { assistantConfig } from "@/lib/assistant/config";
import { MessageText } from "./message-text";
import { useChat } from "./use-chat";

const OPEN_EVENT = "chat:open";

/** Opens the chat from anywhere, such as the command menu. */
export function openChat() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

const suggestions = [
  `What has ${site.name} built?`,
  "What’s his React Native experience?",
  "Is he open to remote work?",
];

const PHONE = "(max-width: 639px)";

const iconButton =
  "grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-40";

export function ChatWidget() {
  const { messages, status, error, send, retry, stop, reset } = useChat();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const stickToEnd = useRef(true);
  const busy = status !== "idle";
  const last = messages.at(-1);

  const show = useCallback(() => {
    const el = dialog.current;
    if (!el) return;
    if (!el.open) {
      // Full screen on phones, where the page behind should be out of reach;
      // a side panel elsewhere, so visitors can read the page as they chat.
      if (window.matchMedia(PHONE).matches) el.showModal();
      else el.show();
      setOpen(true);
    }
    input.current?.focus();
  }, []);

  useEffect(() => {
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, [show]);

  useEffect(() => {
    if (!open) return;
    const button = launcher.current;
    const phone = window.matchMedia(PHONE);
    // Crossing the breakpoint (rotating a phone) swaps modal and panel modes.
    const swap = () => dialog.current?.close();
    phone.addEventListener("change", swap);

    const root = document.documentElement;
    const viewport = window.visualViewport;
    // Follow the visible area, so the keyboard never covers the input.
    const fit = () => {
      dialog.current?.style.setProperty("--chat-height", `${viewport?.height ?? window.innerHeight}px`);
      dialog.current?.style.setProperty("--chat-top", `${viewport?.offsetTop ?? 0}px`);
    };
    if (phone.matches) {
      fit();
      root.style.overflow = "hidden";
      viewport?.addEventListener("resize", fit);
      viewport?.addEventListener("scroll", fit);
    }
    return () => {
      phone.removeEventListener("change", swap);
      viewport?.removeEventListener("resize", fit);
      viewport?.removeEventListener("scroll", fit);
      root.style.overflow = "";
      // Wait a frame: the button is still hidden as the dialog closes.
      requestAnimationFrame(() => button?.focus({ preventScroll: true }));
    };
  }, [open]);

  // Follow the reply, unless the visitor has scrolled up to read.
  useLayoutEffect(() => {
    if (stickToEnd.current && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, status, error, open]);

  // Grow with the text, up to the class's max height.
  useLayoutEffect(() => {
    const el = input.current;
    if (!el || !open) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [draft, open]);

  const ask = (text: string) => {
    const question = text.trim();
    if (!question || busy) return;
    stickToEnd.current = true;
    send(question);
    setDraft("");
    input.current?.focus();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!busy) return ask(draft);
    const unanswered = stop();
    // Nothing had arrived: hand the question back for editing.
    if (unanswered) setDraft((current) => current || unanswered);
    input.current?.focus();
  };

  const onInputKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // isComposing: Enter is confirming a word in a Japanese/Chinese keyboard.
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    ask(draft);
  };

  return (
    <>
      <button
        ref={launcher}
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-label="Ask about me"
        className={`fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-3.5 text-[15px] font-medium text-background shadow-[0_10px_30px_-8px_rgb(0_0_0/0.5)] ring-1 ring-background/30 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-6 sm:bottom-6 sm:px-5 ${open ? "invisible" : ""}`}
      >
        <MessageCircle className="size-5" strokeWidth={1.75} aria-hidden />
        <span className="hidden sm:inline">Ask about me</span>
      </button>

      <dialog
        ref={dialog}
        aria-label={`Ask about ${site.name}`}
        onClose={() => setOpen(false)}
        onKeyDown={(e) => {
          // Phones get Esc from the modal itself; the panel needs it here.
          if (e.key === "Escape" && !e.nativeEvent.isComposing) {
            e.preventDefault();
            dialog.current?.close();
          }
        }}
        className="fixed inset-x-0 top-[var(--chat-top,0px)] bottom-auto z-[55] m-0 h-[var(--chat-height,100dvh)] max-h-none w-full max-w-none flex-col overflow-hidden bg-surface p-0 text-foreground open:flex sm:top-auto sm:right-6 sm:bottom-6 sm:left-auto sm:h-[min(36rem,calc(100dvh-3rem))] sm:w-[25rem] sm:rounded-2xl sm:border sm:border-border sm:shadow-[0_30px_80px_-20px_rgb(0_0_0/0.5)]"
      >
        <header className="flex items-center gap-1 border-b border-border py-3 pr-3 pl-4">
          <div className="min-w-0 flex-1">
            <h2 className="text-[15px] font-semibold">Ask about {site.name}</h2>
            <p className="text-xs text-muted">AI assistant, can make mistakes</p>
          </div>
          <button
            type="button"
            onClick={() => {
              reset();
              setDraft("");
              input.current?.focus();
            }}
            disabled={messages.length === 0}
            aria-label="Start over"
            title="Start over"
            className={iconButton}
          >
            <RotateCcw className="size-4" aria-hidden />
          </button>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close chat" title="Close" className={iconButton}>
            <X className="size-[18px]" aria-hidden />
          </button>
        </header>

        <div
          ref={log}
          role="region"
          aria-label="Conversation"
          tabIndex={0}
          onClick={(e) => {
            // On phones the chat covers the page, so step aside to show it.
            const link = e.target instanceof Element && e.target.closest('a[href^="/"]');
            if (link && window.matchMedia(PHONE).matches) dialog.current?.close();
          }}
          onScroll={(e) => {
            const el = e.currentTarget;
            stickToEnd.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
          }}
          className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-4 text-[15px] leading-relaxed focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          <p>Hi! Ask me about {site.name}’s work, skills or projects.</p>
          {messages.length === 0 && (
            <div className="flex flex-col items-start gap-2">
              {suggestions.map((text) => (
                <button
                  key={text}
                  type="button"
                  onClick={() => ask(text)}
                  className="rounded-full border border-border bg-surface-2 px-3.5 py-2 text-left text-sm transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {text}
                </button>
              ))}
            </div>
          )}
          {messages.map((message, i) =>
            message.role === "user" ? (
              <p
                key={i}
                className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-surface-2 px-3.5 py-2 whitespace-pre-wrap [overflow-wrap:anywhere]"
              >
                <span className="sr-only">You: </span>
                {message.content}
              </p>
            ) : (
              <div key={i}>
                <span className="sr-only">Assistant: </span>
                <MessageText text={message.content} />
              </div>
            ),
          )}
          {status === "waiting" && <p className="text-muted motion-safe:animate-pulse">Thinking…</p>}
          {error && (
            <div role="alert" className="flex flex-col items-start gap-2 rounded-xl border border-border-strong p-3 text-sm">
              <p>{error}</p>
              <button
                type="button"
                onClick={() => {
                  retry();
                  input.current?.focus();
                }}
                className="font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Try again
              </button>
            </div>
          )}
        </div>

        <form onSubmit={onSubmit} className="border-t border-border p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:pb-3">
          <div className="flex items-end gap-2 rounded-2xl border border-border bg-surface-2 p-1.5 pl-3.5 focus-within:border-accent">
            {/* 16px text stops iOS zooming in when the field is focused. */}
            <textarea
              ref={input}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={onInputKey}
              rows={1}
              maxLength={assistantConfig.maxUserChars}
              aria-label="Your question"
              placeholder="Type a question…"
              enterKeyHint="send"
              className="max-h-32 min-w-0 flex-1 resize-none bg-transparent py-1.5 text-[16px] leading-6 outline-none placeholder:text-muted"
            />
            <button
              type="submit"
              disabled={!busy && !draft.trim()}
              aria-label={busy ? "Stop" : "Send"}
              title={busy ? "Stop" : "Send"}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground text-background transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-30"
            >
              {busy ? <Square className="size-3.5 fill-current" aria-hidden /> : <ArrowUp className="size-[18px]" aria-hidden />}
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-muted">
            {draft.length >= assistantConfig.maxUserChars - 100
              ? `${draft.length} of ${assistantConfig.maxUserChars} characters`
              : "Answers come from Groq. Don’t share private info."}
          </p>
        </form>

        {/* Announce whole answers, not every piece as it streams in. */}
        <p className="sr-only" aria-live="polite">
          {busy ? "Thinking" : last?.role === "assistant" ? last.content : ""}
        </p>
      </dialog>
    </>
  );
}
