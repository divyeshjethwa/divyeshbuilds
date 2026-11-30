"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const options = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
] as const;

type Choice = (typeof options)[number]["value"];

const subscribe = () => () => {};

export function ThemeMenu() {
  const { theme, setTheme } = useTheme();
  // The saved theme is only known on the client; show "system" until hydrated.
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const current: Choice = mounted && options.some((o) => o.value === theme) ? (theme as Choice) : "system";
  const CurrentIcon = options.find((o) => o.value === current)!.icon;

  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  // Focus the selected option when the menu opens.
  useEffect(() => {
    if (open) items.current[options.findIndex((o) => o.value === current)]?.focus();
  }, [open, current]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  const choose = (value: Choice) => {
    setTheme(value);
    close();
  };

  const onMenuKeyDown = (e: KeyboardEvent) => {
    const i = items.current.findIndex((el) => el === document.activeElement);
    const last = options.length - 1;
    const focus = (n: number) => items.current[n]?.focus();
    switch (e.key) {
      case "Escape":
        e.preventDefault();
        close();
        break;
      case "ArrowDown":
        e.preventDefault();
        focus(i >= last ? 0 : i + 1);
        break;
      case "ArrowUp":
        e.preventDefault();
        focus(i <= 0 ? last : i - 1);
        break;
      case "Home":
        e.preventDefault();
        focus(0);
        break;
      case "End":
        e.preventDefault();
        focus(last);
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-label={`Theme: ${options.find((o) => o.value === current)!.label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="theme-menu"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className="grid size-9 place-items-center rounded-full border border-border bg-surface-2 text-foreground transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <CurrentIcon className="size-[17px]" strokeWidth={1.75} aria-hidden />
      </button>

      {open && (
        <div
          id="theme-menu"
          role="menu"
          aria-label="Theme"
          onKeyDown={onMenuKeyDown}
          className="absolute top-full right-0 mt-2 w-40 rounded-xl border border-border bg-surface-2 p-1 shadow-[0_12px_32px_-8px_rgb(0_0_0/0.35)]"
        >
          {options.map(({ value, label, icon: Icon }, i) => {
            const selected = value === current;
            return (
              <button
                key={value}
                ref={(el) => {
                  items.current[i] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                tabIndex={-1}
                onClick={() => choose(value)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] outline-none transition-colors hover:bg-border focus-visible:bg-border ${
                  selected ? "bg-border/60" : ""
                }`}
              >
                <Icon className="size-4" strokeWidth={1.75} aria-hidden />
                {label}
                {selected && <Check className="ml-auto size-3.5" aria-hidden />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
