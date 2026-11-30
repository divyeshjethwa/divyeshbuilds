import {
  Activity,
  Apple,
  Bell,
  BellRing,
  Ellipsis,
  ExternalLink,
  Globe,
  Layers,
  Monitor,
  Plus,
  Settings,
} from "lucide-react";
import { UptimeChart } from "@/components/uptime-chart";

/** Mockup canvas size; ScaledStage fits it to the frame. */
export const DASHBOARD_SIZE = { width: 1000, height: 572 };

const nav = [
  { label: "Monitors", icon: Monitor, active: true },
  { label: "Incidents", icon: Bell },
  { label: "Notifications", icon: BellRing },
  { label: "Status page", icon: ExternalLink },
];

const monitors = [
  { name: "Portfolio", url: "https://divyeshbuilds.netlify.app", icon: Globe, ms: 238 },
  { name: "PocketUI", url: "https://pocketui.netlify.app", icon: Layers, ms: 312 },
  { name: "EatAndTrack", url: "https://eatandtrack.netlify.app", icon: Apple, ms: 147 },
];

function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-xl border border-white/[0.08] bg-[#0f0f12] ${className}`}>{children}</div>
  );
}

function StatusPill() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0d2a17] px-2 py-1 text-[11px] text-[#4ade80]">
      <span className="size-1.5 rounded-full bg-[#22c55e]" />
      Operational
    </span>
  );
}

export function PulseOpsDashboard() {
  return (
    <div
      aria-hidden
      className="flex h-full w-full bg-[#09090b] font-sans text-white antialiased"
      style={{ width: DASHBOARD_SIZE.width, height: DASHBOARD_SIZE.height }}
    >
      {/* Sidebar */}
      <aside className="flex w-[200px] shrink-0 flex-col border-r border-white/[0.07] px-3.5 py-5">
        <div className="flex items-center gap-2.5 px-2">
          <span className="grid size-6 place-items-center rounded-full bg-[#1d4ed8]">
            <Activity className="size-3.5" strokeWidth={2.5} />
          </span>
          <span className="text-[15px] font-semibold">PulseOps</span>
        </div>
        <ul className="mt-6 space-y-1">
          {nav.map(({ label, icon: Icon, active }) => (
            <li
              key={label}
              className={`flex items-center gap-3 rounded-md px-2.5 py-2 text-[12.5px] ${
                active ? "bg-white/[0.07] text-white" : "text-white/75"
              }`}
            >
              <Icon className="size-4" strokeWidth={1.75} />
              {label}
            </li>
          ))}
        </ul>
        <div className="mx-2.5 my-4 border-t border-white/[0.08]" />
        <div className="flex items-center gap-3 px-2.5 py-2 text-[12.5px] text-white/75">
          <Settings className="size-4" strokeWidth={1.75} />
          Settings
        </div>
      </aside>

      {/* Main */}
      <main className="flex min-w-0 flex-1 flex-col gap-3.5 px-6 py-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[19px] font-semibold tracking-tight">Monitors</div>
            <div className="mt-0.5 text-[12px] text-white/65">
              Track the availability and health of your services.
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-[11.5px] font-medium text-black">
            <Plus className="size-3.5" strokeWidth={2.25} />
            Add monitor
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3.5">
          {[
            { label: "Operational", value: 3, dot: true },
            { label: "Total monitors", value: 3 },
            { label: "Incidents", value: 0 },
          ].map((s) => (
            <Card key={s.label} className="px-3.5 py-3">
              <div className="flex items-center gap-1.5 text-[11px] text-white/75">
                {s.dot && <span className="size-1.5 rounded-full bg-[#22c55e]" />}
                {s.label}
              </div>
              <div className="mt-1.5 text-[19px] font-semibold">{s.value}</div>
            </Card>
          ))}
        </div>

        <Card className="px-3.5 pt-3 pb-2">
          <div className="text-[11.5px] font-medium">Uptime (last 24 hours)</div>
          <UptimeChart width={740} height={140} axes className="mt-2 h-[140px] w-full text-white" />
        </Card>

        <Card className="overflow-hidden">
          <div className="grid grid-cols-[1fr_140px_150px_28px] border-b border-white/[0.07] px-3.5 py-2 text-[10.5px] text-white/70">
            <span>Monitor</span>
            <span>Status</span>
            <span>Response time</span>
            <span />
          </div>
          {monitors.map(({ name, url, icon: Icon, ms }, i) => (
            <div
              key={name}
              className={`grid grid-cols-[1fr_140px_150px_28px] items-center px-3.5 py-2 ${
                i < monitors.length - 1 ? "border-b border-white/[0.07]" : ""
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="size-4 text-white/85" strokeWidth={1.75} />
                <span>
                  <span className="block text-[11.5px]">{name}</span>
                  <span className="block text-[10px] text-white/55">{url}</span>
                </span>
              </span>
              <span>
                <StatusPill />
              </span>
              <span className="text-[11.5px]">{ms} ms</span>
              <Ellipsis className="size-4 text-white/70" />
            </div>
          ))}
        </Card>
      </main>
    </div>
  );
}
