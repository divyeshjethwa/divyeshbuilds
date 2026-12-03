import Link from "next/link";
import type { ReactNode } from "react";
import { allProjects } from "@/content/projects";
import { site } from "@/content/site";

/*
 * Renders the small part of Markdown the assistant uses: paragraphs, lists,
 * bold, italic, code and links. It builds React elements, never HTML strings,
 * so nothing in a reply can run as code.
 */

const projectLinks = allProjects.flatMap((p) => [p.links.live, p.links.code]).filter((l) => l !== undefined);
const trusted = [site.links.github, site.links.linkedin, ...projectLinks].map((href) => href.replace(/\/$/, ""));

/** The href to use, or null when the model links somewhere we don't vouch for. */
function safeHref(raw: string) {
  if (raw.replace(/^mailto:/, "") === site.links.email) return `mailto:${site.links.email}`;
  let url: URL;
  try {
    url = new URL(raw, site.url);
  } catch {
    return null;
  }
  if (url.origin === site.url) {
    // A path like "//other.com" would leave the site.
    return url.pathname.replace(/^\/+/, "/") + url.search + url.hash;
  }
  const href = url.href.replace(/\/$/, "");
  return trusted.some((base) => href === base || href.startsWith(`${base}/`)) ? url.href : null;
}

function SmartLink({ to, children }: { to: string; children: ReactNode }) {
  const href = safeHref(to);
  const className =
    "break-words text-accent underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  if (!href) return <>{children}</>;
  if (href.startsWith("mailto:")) return <a href={href} className={className}>{children}</a>;
  // Pages open in place, so the chat stays; files and other sites get a tab.
  if (href.startsWith("/") && !href.endsWith(".pdf")) {
    return <Link href={href} className={className}>{children}</Link>;
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const inlinePattern =
  /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^()\s]+)\)|`([^`]+)`|(https?:\/\/[^\s<>*`]+)|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|\*([^*\s][^*]*)\*/g;

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(inlinePattern)) {
    const [whole, bold, label, href, code, rawUrl, email, italic] = m;
    const key = m.index;
    let length = whole.length;
    if (key > last) out.push(text.slice(last, key));
    if (bold) out.push(<strong key={key} className="font-semibold">{inline(bold)}</strong>);
    else if (label) out.push(<SmartLink key={key} to={href}>{label.replace(/\*\*/g, "")}</SmartLink>);
    else if (code) out.push(<code key={key} className="font-mono text-[0.9em]">{code}</code>);
    else if (rawUrl) {
      // "See https://example.com." should not link the full stop.
      const url = rawUrl.replace(/[.,;:!?)\]'"’”]+$/, "");
      length = url.length;
      out.push(<SmartLink key={key} to={url}>{url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</SmartLink>);
    } else if (email) out.push(<SmartLink key={key} to={email}>{email}</SmartLink>);
    else if (italic) out.push(<em key={key}>{inline(italic)}</em>);
    last = key + length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type Block = { type: "p" | "ul" | "ol"; lines: string[] };

function blocksOf(text: string) {
  const blocks: Block[] = [];
  let open = null as Block | null;
  for (const line of text.split("\n")) {
    const item = /^\s*(?:([-*•])|\d+[.)])\s+(.*)$/.exec(line);
    if (item) {
      const type = item[1] ? "ul" : "ol";
      if (open?.type !== type) {
        open = { type, lines: [] };
        blocks.push(open);
      }
      open.lines.push(item[2]);
    } else if (!line.trim()) {
      // A blank line ends a paragraph but not a list with spaced items.
      if (open?.type === "p") open = null;
    } else {
      const plain = line.trim().replace(/^#{1,6}\s+/, "");
      if (open?.type === "p") open.lines.push(plain);
      else {
        open = { type: "p", lines: [plain] };
        blocks.push(open);
      }
    }
  }
  return blocks;
}

export function MessageText({ text }: { text: string }) {
  return (
    <div className="flex flex-col gap-2.5 [overflow-wrap:anywhere]">
      {blocksOf(text).map((block, i) => {
        if (block.type === "p") return <p key={i} className="whitespace-pre-line">{inline(block.lines.join("\n"))}</p>;
        const List = block.type;
        return (
          <List key={i} className={`flex flex-col gap-1.5 pl-5 ${List === "ul" ? "list-disc" : "list-decimal"}`}>
            {block.lines.map((line, j) => (
              <li key={j}>{inline(line)}</li>
            ))}
          </List>
        );
      })}
    </div>
  );
}
