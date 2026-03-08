import Sidebar from "@/components/Sidebar";
import { Download, Bell } from "lucide-react";

const kpiCards = [
  { label: "Active Agents", value: "18", meta: "+3 this week", metaColor: "#34E8C4" },
  { label: "Voice Minutes", value: "4,830", meta: "+9.2% week-over-week", metaColor: "#4CC4FF" },
  { label: "TTS Characters", value: "4.2M", meta: "Cartesia dominant", metaColor: "#8DA2FF" },
  { label: "STT Minutes", value: "1,920", meta: "Deepgram Nova-2", metaColor: "#3AA8FF" },
];

const trafficData = [
  { hour: "08:00", count: 124, pct: 52, color: "#38BDF8" },
  { hour: "10:00", count: 178, pct: 74, color: "#38BDF8" },
  { hour: "12:00", count: 242, pct: 100, color: "#00C2FF" },
  { hour: "14:00", count: 219, pct: 90, color: "#38BDF8" },
  { hour: "16:00", count: 164, pct: 68, color: "#38BDF8" },
];

const topClients = [
  { name: "John", units: "2,140 units", pct: 100, barColor: "#00AFFF", valColor: "#4CC4FF" },
  { name: "Mike", units: "1,760 units", pct: 82, barColor: "#00D1A0", valColor: "#34E8C4" },
  { name: "Sarah", units: "1,420 units", pct: 66, barColor: "#A855F7", valColor: "#8DA2FF" },
];

const events = [
  { agent: "Onboarding Bot", client: "John", metric: "TTS Characters", value: "42,118", time: "10:42" },
  { agent: "Support Agent", client: "Sarah", metric: "STT Minutes", value: "63.4", time: "10:37" },
  { agent: "Sales Qualifier", client: "Mike", metric: "LiveKit Minutes", value: "118.2", time: "10:31" },
];

export default function UsagePage() {
  return (
    <div className="flex h-full">
      <Sidebar />

      <main className="flex-1 flex flex-col gap-[20px] px-[32px] py-[28px] bg-[var(--bg-page)] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col gap-[4px]">
            <h1 className="text-[22px] font-bold text-[var(--text-primary)] tracking-tight">USAGE METRICS</h1>
            <p className="text-[13px] text-[var(--text-muted)]">Track tokens, characters, sessions, and usage trend across clients</p>
          </div>
          <div className="flex items-center gap-[12px]">
            <button className="flex items-center gap-[6px] px-[16px] py-[9px] bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-muted)] text-[13px] font-medium hover:text-[var(--text-primary)] transition-colors">
              <Download size={14} />
              EXPORT
            </button>
            <button className="flex items-center gap-[6px] px-[16px] py-[9px] bg-[var(--accent-blue)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity">
              <Bell size={14} />
              + SET ALERT
            </button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="flex gap-[12px] w-full">
          {kpiCards.map((card) => (
            <div key={card.label} className="flex-1 flex flex-col gap-[8px] px-[18px] py-[16px] bg-[var(--bg-card)] border border-[var(--border)]">
              <span className="text-[12px] font-medium text-[var(--text-muted)]">{card.label}</span>
              <span className="text-[24px] font-bold text-[var(--text-primary)]">{card.value}</span>
              <span className="text-[12px] font-medium" style={{ color: card.metaColor }}>{card.meta}</span>
            </div>
          ))}
        </div>

        {/* Usage Row: Traffic + Top Clients */}
        <div className="flex gap-[16px] w-full">
          {/* Traffic by Hour */}
          <div className="flex-1 flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="px-[18px] py-[14px] border-b border-[var(--border)]">
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">Traffic by Hour</p>
              <p className="text-[11px] text-[var(--text-muted)]">Today across all clients</p>
            </div>
            <div className="flex flex-col gap-[8px] px-[18px] py-[14px]">
              {trafficData.map((row) => (
                <div key={row.hour} className="flex items-center gap-[8px]">
                  <span className="text-[11px] text-[var(--text-muted)] w-[44px]">{row.hour}</span>
                  <div className="flex-1 h-[9px] bg-[var(--bg-chip)]">
                    <div
                      className="h-full"
                      style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                    />
                  </div>
                  <span className="text-[11px] text-[#A8BEDD] w-[36px] text-right">{row.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Clients by Usage */}
          <div className="w-[320px] flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="px-[18px] py-[14px] border-b border-[var(--border)]">
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">Top Clients by Usage</p>
              <p className="text-[11px] text-[var(--text-muted)]">Rolling 7-day units</p>
            </div>
            <div className="flex flex-col gap-[12px] px-[18px] py-[14px]">
              {topClients.map((client) => (
                <div key={client.name} className="flex flex-col gap-[6px]">
                  <div className="flex justify-between items-center">
                    <span className="text-[12px] font-semibold text-[var(--text-primary)]">{client.name}</span>
                    <span className="text-[12px] font-semibold" style={{ color: client.valColor }}>{client.units}</span>
                  </div>
                  <div className="h-[7px] bg-[var(--bg-chip)] w-full">
                    <div
                      className="h-full"
                      style={{ width: `${client.pct}%`, backgroundColor: client.barColor }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Usage Events */}
        <div className="flex flex-col bg-[var(--bg-card)] border border-[var(--border)] w-full">
          <div className="px-[18px] py-[14px] border-b border-[var(--border)]">
            <p className="text-[14px] font-semibold text-[var(--text-primary)]">Recent Usage Events</p>
            <p className="text-[11px] text-[var(--text-muted)]">Realtime activity feed</p>
          </div>
          {/* Column Headers */}
          <div className="flex px-[18px] py-[10px] bg-[var(--bg-col-header)] border-b border-[var(--border)]">
            <span className="text-[11px] font-medium text-[var(--text-muted)] w-[180px]">AGENT</span>
            <span className="text-[11px] font-medium text-[var(--text-muted)] w-[160px]">CLIENT</span>
            <span className="text-[11px] font-medium text-[var(--text-muted)] w-[180px]">METRIC</span>
            <span className="text-[11px] font-medium text-[var(--text-muted)] w-[120px]">VALUE</span>
            <span className="text-[11px] font-medium text-[var(--text-muted)] w-[120px]">TIME</span>
          </div>
          {events.map((ev, i) => (
            <div key={i} className={`flex items-center px-[18px] py-[12px] ${i < events.length - 1 ? "border-b border-[var(--border)]" : ""}`}>
              <span className="text-[13px] text-[var(--text-primary)] w-[180px]">{ev.agent}</span>
              <span className="text-[13px] text-[#A8BEDD] w-[160px]">{ev.client}</span>
              <span className="text-[13px] text-[#A8BEDD] w-[180px]">{ev.metric}</span>
              <span className="text-[13px] font-semibold text-[var(--text-primary)] w-[120px]">{ev.value}</span>
              <span className="text-[13px] text-[var(--text-muted)] w-[120px]">{ev.time}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
