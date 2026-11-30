"use client";

import { useSyncExternalStore } from "react";
import { ChevronDown, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const icons = { system: Monitor, light: Sun, dark: Moon } as const;
type Choice = keyof typeof icons;

const subscribe = () => () => {};

export function ThemeSelect() {
  const { theme, setTheme } = useTheme();
  // The stored theme is only known on the client; render "system" until hydrated.
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const value = (mounted && theme && theme in icons ? theme : "system") as Choice;
  const Icon = icons[value];

  return (
    <label className="relative inline-flex h-9 items-center rounded-lg border border-border bg-surface-2 text-[13px] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
      <span className="sr-only">Colour theme</span>
      <Icon className="pointer-events-none absolute left-3 size-4" aria-hidden />
      <select
        value={value}
        onChange={(e) => setTheme(e.target.value)}
        className="h-full appearance-none rounded-lg bg-transparent pr-8 pl-9 outline-none"
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 size-3.5" aria-hidden />
    </label>
  );
}
