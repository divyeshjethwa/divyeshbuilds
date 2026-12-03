"use client";

import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type KeyboardEvent,
} from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Command,
  CornerDownLeft,
  FileText,
  FolderKanban,
  House,
  Mail,
  MessageCircle,
  Monitor,
  Moon,
  Search,
  Sun,
  User,
} from "lucide-react";
import { openChat } from "@/components/chat/chat-widget";
import { caseStudies } from "@/content/projects";
import { site } from "@/content/site";

const OPEN_EVENT = "command-palette:open";

/** Opens the palette from anywhere, such as a button. */
export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

const noop = () => () => {};

/** True on Apple devices, so hints read ⌘K there and Ctrl K elsewhere. */
export function useIsMac() {
  return useSyncExternalStore(
    noop,
    () => /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent),
    () => true,
  );
}

type Action =
  | { type: "go"; href: string }
  | { type: "open"; href: string }
  | { type: "theme"; value: "light" | "dark" | "system" }
  | { type: "chat" }
  | { type: "copy-email" };

type Item = {
  id: string;
  group: string;
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  keywords?: string;
  action: Action;
};

const baseItems: Item[] = [
  ...caseStudies.map((p) => ({
    id: `project-${p.slug}`,
    group: "Projects",
    label: p.name,
    icon: FolderKanban,
    keywords: `${p.caseStudy.tagline} ${p.stack.join(" ")} case study`,
    action: { type: "go", href: `/projects/${p.slug}` } as const,
  })),
  { id: "all-projects", group: "Projects", label: "All projects", icon: FolderKanban, keywords: "list work", action: { type: "go", href: "/projects" } },
  { id: "home", group: "Go to", label: "Home", icon: House, keywords: "start top", action: { type: "go", href: "/" } },
  { id: "experience", group: "Go to", label: "Experience", icon: Briefcase, keywords: "jobs work history roles", action: { type: "go", href: "/#experience" } },
  { id: "about", group: "Go to", label: "About me", icon: User, keywords: "bio photos personal", action: { type: "go", href: "/#about" } },
  { id: "ask", group: "Contact", label: `Ask about ${site.name}`, icon: MessageCircle, keywords: "chat ai assistant chatbot question", action: { type: "chat" } },
  { id: "copy-email", group: "Contact", label: "Copy email address", icon: Mail, keywords: `${site.links.email} mail contact hire`, action: { type: "copy-email" } },
  { id: "resume", group: "Contact", label: "Open résumé", icon: FileText, keywords: "resume cv pdf", action: { type: "open", href: site.links.resume } },
  { id: "github", group: "Contact", label: "GitHub", icon: ArrowUpRight, keywords: "code repos", action: { type: "open", href: site.links.github } },
  { id: "linkedin", group: "Contact", label: "LinkedIn", icon: ArrowUpRight, keywords: "profile", action: { type: "open", href: site.links.linkedin } },
  { id: "theme-light", group: "Theme", label: "Light theme", icon: Sun, keywords: "appearance mode", action: { type: "theme", value: "light" } },
  { id: "theme-dark", group: "Theme", label: "Dark theme", icon: Moon, keywords: "appearance mode night", action: { type: "theme", value: "dark" } },
  { id: "theme-system", group: "Theme", label: "System theme", icon: Monitor, keywords: "appearance mode auto", action: { type: "theme", value: "system" } },
];

export function CommandPalette() {
  const router = useRouter();
  const { setTheme } = useTheme();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);

  const close = () => dialog.current?.close();

  const items = useMemo(
    () =>
      copied
        ? baseItems.map((i) => (i.id === "copy-email" ? { ...i, label: "Email copied", icon: Check } : i))
        : baseItems,
    [copied],
  );

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return items;
    return items.filter((item) => {
      const text = `${item.label} ${item.group} ${item.keywords ?? ""}`.toLowerCase();
      return words.every((w) => text.includes(w));
    });
  }, [items, query]);

  const show = () => {
    const el = dialog.current;
    if (!el || el.open) return;
    setQuery("");
    setActive(0);
    setOpen(true);
    el.showModal();
    input.current?.focus();
  };

  // ⌘K / Ctrl+K toggles; other components can open it with openCommandPalette().
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) close();
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, show);
    };
  });

  const runItem = (item: Item | undefined) => {
    if (!item) return;
    const { action } = item;
    switch (action.type) {
      case "go":
        close();
        router.push(action.href);
        break;
      case "open":
        close();
        window.open(action.href, "_blank", "noopener,noreferrer");
        break;
      case "chat":
        close();
        openChat();
        break;
      case "theme":
        setTheme(action.value);
        close();
        break;
      case "copy-email":
        navigator.clipboard?.writeText(site.links.email).then(
          () => {
            setCopied(true);
            setTimeout(close, 900);
          },
          () => {
            close();
            window.location.href = `mailto:${site.links.email}`;
          },
        );
        break;
    }
  };

  const moveTo = (index: number) => {
    setActive(index);
    const item = results[index];
    if (item) document.getElementById(`${listId}-${item.id}`)?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const last = results.length - 1;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      moveTo(active >= last ? 0 : active + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      moveTo(active <= 0 ? last : active - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      runItem(results[active]);
    }
  };

  const activeItem = results[active];

  return (
    <dialog
      ref={dialog}
      aria-label="Command menu"
      onClose={() => {
        setOpen(false);
        setCopied(false);
      }}
      onClick={(e) => {
        // A click on the backdrop lands on the dialog element itself.
        if (e.target === e.currentTarget) close();
      }}
      className="mx-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl border border-border bg-surface p-0 text-foreground shadow-[0_30px_80px_-20px_rgb(0_0_0/0.5)] backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      {open && (
        <div className="flex max-h-[min(32rem,70vh)] flex-col">
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="size-[18px] shrink-0 text-subtle" aria-hidden />
            <input
              ref={input}
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={activeItem ? `${listId}-${activeItem.id}` : undefined}
              aria-autocomplete="list"
              aria-label="Search projects, pages and actions"
              placeholder="Search projects, pages and actions…"
              spellCheck={false}
              autoComplete="off"
              className="h-14 min-w-0 flex-1 bg-transparent text-[16px] outline-none placeholder:text-subtle"
            />
            <kbd className="hidden rounded-md border border-border bg-surface-2 px-1.5 py-0.5 font-sans text-[11px] text-muted sm:block">
              Esc
            </kbd>
          </div>

          <ul id={listId} role="listbox" aria-label="Results" className="flex-1 overflow-y-auto overscroll-contain p-2">
            {results.length === 0 && (
              <li className="px-3 py-8 text-center text-sm text-muted" role="presentation">
                No results for &ldquo;{query}&rdquo;
              </li>
            )}
            {results.map((item, i) => {
              const header = i === 0 || results[i - 1].group !== item.group ? item.group : null;
              const selected = i === active;
              const Icon = item.icon;
              return (
                <li key={item.id} role="presentation">
                  {header && (
                    <div role="presentation" className="px-3 pt-3 pb-1.5 text-xs font-medium text-subtle first:pt-1">
                      {header}
                    </div>
                  )}
                  <div
                    id={`${listId}-${item.id}`}
                    role="option"
                    aria-selected={selected}
                    onPointerMove={() => active !== i && setActive(i)}
                    onClick={() => runItem(item)}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] ${
                      selected ? "bg-surface-2 text-foreground" : "text-foreground/85"
                    }`}
                  >
                    <Icon className="size-4 shrink-0 text-muted" strokeWidth={1.75} />
                    <span className="truncate">{item.label}</span>
                    {item.action.type === "open" && <span className="sr-only">(opens in a new tab)</span>}
                    {selected && <CornerDownLeft className="ml-auto size-3.5 shrink-0 text-subtle" aria-hidden />}
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-4 border-t border-border px-4 py-2.5 text-xs text-subtle sm:flex">
            <span>↑↓ to move</span>
            <span>Enter to open</span>
            <span className="ml-auto">{site.brand}</span>
          </div>
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </p>
    </dialog>
  );
}

/** Small header button that opens the palette; useful on touch screens. */
export function CommandButton() {
  const isMac = useIsMac();
  return (
    <button
      type="button"
      onClick={openCommandPalette}
      aria-label="Open command menu"
      aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
      title={isMac ? "Command menu (⌘K)" : "Command menu (Ctrl K)"}
      className="grid size-9 place-items-center rounded-full border border-border bg-surface-2 text-foreground transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Search className="size-[17px]" strokeWidth={1.75} aria-hidden />
    </button>
  );
}

/** The "⌘ K" keys on the homepage card, as a button that opens the palette. */
export function ShortcutTrigger() {
  const isMac = useIsMac();
  return (
    <button
      type="button"
      onClick={openCommandPalette}
      aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
      className="group/kbd -m-2 flex items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="flex gap-2" aria-hidden>
        <kbd className="grid size-10 place-items-center rounded-lg border border-border bg-surface-2 font-sans text-[13px] transition-colors group-hover/kbd:border-border-strong">
          {isMac ? <Command className="size-4" /> : "Ctrl"}
        </kbd>
        <kbd className="grid size-10 place-items-center rounded-lg border border-border bg-surface-2 font-sans text-[15px] transition-colors group-hover/kbd:border-border-strong">
          K
        </kbd>
      </span>
      <span className="text-[15px] leading-tight">
        Keyboard shortcuts
        <span className="block text-[13px] text-muted">Press {isMac ? "⌘K" : "Ctrl K"} or tap to try</span>
      </span>
    </button>
  );
}
