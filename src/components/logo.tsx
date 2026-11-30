import { CodeXml } from "lucide-react";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`grid size-8 place-items-center rounded-lg bg-accent text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] ${className}`}
    >
      <CodeXml className="size-[18px]" strokeWidth={2.25} />
    </span>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`text-[19px] tracking-tight ${className}`}>
      <span className="font-semibold">divyesh</span>
      <span className="font-normal text-foreground/90">.builds</span>
    </span>
  );
}
