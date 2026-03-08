import Sidebar from "@/components/Sidebar";
import { Download, Plus, Users, RefreshCw, Info, Wallet, AlertTriangle } from "lucide-react";

const kpiCards = [
  {
    label: "Total Spent",
    value: "$842.50",
    sub: "↑ +12.4% from Jan",
    subColor: "text-[var(--green-positive)]",
    icon: "💰",
  },
  {
    label: "LiveKit Cloud",
    value: "$312.80",
    sub: "Hosting  ·  37% of total",
    subColor: "text-[var(--text-muted)]",
    icon: "☁️",
  },
  {
    label: "Cartesia TTS",
    value: "$287.40",
    sub: "Voice gen  ·  34% of total",
    subColor: "text-[var(--text-muted)]",
    icon: "🔊",
  },
  {
    label: "Deepgram STT",
    value: "$242.30",
    sub: "Transcription  ·  29% of total",
    subColor: "text-[var(--text-muted)]",
    icon: "🎙️",
  },
];

const clientRows = [
  { name: "John", api: "Apr.", livekit: "$126.20", cartesia: "$94.99", deepgram: "$84.90", total: "$306.20", highlight: true },
  { name: "Sarah", api: "—", livekit: "$93.28", cartesia: "$72.50", deepgram: "$82.10", total: "$248.00", highlight: false },
  { name: "Mike", api: "$32.6", livekit: "$100.91", cartesia: "$110.49", deepgram: "$75.30", total: "$288.30", highlight: false },
];

const services = [
  { name: "LiveKit Cloud", amount: "$312.87", bar: 37, color: "#009DFF" },
  { name: "Cartesia TTS", amount: "$287.40", bar: 34, color: "#8B5CF6" },
  { name: "Deepgram STT", amount: "$242.30", bar: 29, color: "#10B981" },
];

const recentCharges = [
  { service: "LiveKit Cloud", desc: "Room minutes · Agent sessions", amount: "$124.20", status: "Paid" },
  { service: "Cartesia TTS", desc: "2.4M characters generated", amount: "$96.00", status: "Paid" },
  { service: "Deepgram STT", desc: "840 minutes · Nova-2 model", amount: "$84.00", status: "Paid" },
  { service: "LiveKit Cloud", desc: "SIP trunking · Inbound calls", amount: "$88.60", status: "Paid" },
  { service: "Cartesia TTS", desc: "1.8M characters generated", amount: "$72.00", status: "Processing" },
];

const walletItems = [
  { label: "LiveKit Cloud", amount: "+$2,500.00", color: "text-[var(--green-positive)]" },
  { label: "Deepgram STT", amount: "$842.50", color: "text-[var(--text-primary)]" },
  { label: "Available", amount: "$1,657.50", color: "text-[var(--text-muted)]" },
];

const riskItems = [
  { label: "YoY Growth", value: "19.7%", pct: 70, color: "#D97706" },
  { label: "Runway", value: "58d", pct: 45, color: "#009DFF" },
  { label: "Alert Budget", value: "76%", pct: 76, color: "#EF4444" },
];

const trendDays = [
  { day: "Mon", val: 30 },
  { day: "Tue", val: 95 },
  { day: "Wed", val: 60 },
  { day: "Thu", val: 100 },
  { day: "Fri", val: 75 },
  { day: "Sat", val: 50 },
  { day: "Sun", val: 40 },
];

function StatusBadge({ status }: { status: string }) {
  if (status === "Paid")
    return <span className="text-[var(--green-paid)] text-[13px] font-medium">{status}</span>;
  if (status === "Processing")
    return <span className="text-[var(--yellow-warn)] text-[13px] font-medium">{status}</span>;
  return <span className="text-[var(--text-muted)] text-[13px]">{status}</span>;
}

export default function OverviewPage() {
  return (
    <div className="flex h-full">
      <Sidebar />

      {/* Main */}
      <main className="flex-1 flex flex-col gap-[24px] px-[32px] py-[28px] bg-[var(--bg-page)] overflow-y-auto">

        {/* Page Header */}
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col gap-[4px]">
            <h1 className="text-[22px] font-bold text-[var(--text-primary)] tracking-tight">OVERVIEW</h1>
            <p className="text-[13px] text-[var(--text-muted)]">February 2026  ·  LiveKit Cloud  ·  Cartesia TTS  ·  Deepgram STT</p>
          </div>
          <div className="flex items-center gap-[12px]">
            <button className="flex items-center gap-[6px] px-[16px] py-[9px] bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-muted)] text-[13px] font-medium hover:text-[var(--text-primary)] transition-colors">
              <Download size={14} />
              EXPORT
            </button>
            <button className="flex items-center gap-[6px] px-[16px] py-[9px] bg-[var(--accent-blue)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity">
              <Plus size={14} />
              + MCP REPORT
            </button>
          </div>
        </div>

        {/* Client Filter */}
        <div className="flex items-center gap-[10px] w-full">
          <Users size={14} className="text-[var(--text-muted)]" />
          <span className="text-[13px] font-medium text-[var(--text-muted)]">Client:</span>
          <div className="w-[1px] h-[18px] bg-[var(--border)]" />
          <button className="flex items-center px-[14px] py-[5px] bg-[var(--accent-blue)] text-white text-[12px] font-medium">All Clients</button>
          {["John", "Sarah", "Mike"].map((c) => (
            <button key={c} className="flex items-center px-[14px] py-[5px] bg-[var(--bg-chip)] border border-[var(--border)] text-[var(--text-muted)] text-[12px] hover:text-[var(--text-primary)] transition-colors">
              {c}
            </button>
          ))}
          <button className="flex items-center gap-[4px] px-[12px] py-[5px] bg-[var(--bg-chip)] border border-[var(--border)] text-[var(--text-muted)] text-[12px] hover:text-[var(--text-primary)] transition-colors">
            <Plus size={12} />
            Add Client
          </button>
        </div>

        {/* KPI Cards */}
        <div className="flex gap-[16px] w-full">
          {kpiCards.map((card) => (
            <div key={card.label} className="flex-1 flex flex-col gap-[10px] p-[20px] bg-[var(--bg-card)] border border-[var(--border)]">
              <div className="flex items-center justify-between w-full">
                <span className="text-[12px] font-medium text-[var(--text-muted)] uppercase tracking-wide">{card.label}</span>
                <Info size={13} className="text-[var(--text-muted)] opacity-50" />
              </div>
              <span className="text-[26px] font-bold text-[var(--text-primary)]">{card.value}</span>
              <span className={`text-[12px] font-medium ${card.subColor}`}>{card.sub}</span>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-[4px] p-[4px] bg-[var(--bg-chip)] w-fit">
          <button className="flex items-center px-[14px] py-[6px] bg-[var(--accent-blue-tab)] text-[var(--text-primary)] text-[13px] font-medium">
            Overview
          </button>
          <button className="flex items-center px-[14px] py-[6px] text-[var(--text-muted)] text-[13px] hover:text-[var(--text-primary)] transition-colors">
            By Service
          </button>
          <button className="flex items-center px-[14px] py-[6px] text-[var(--text-muted)] text-[13px] hover:text-[var(--text-primary)] transition-colors">
            By Client
          </button>
        </div>

        {/* Three Columns */}
        <div className="flex gap-[16px] w-full">
          {/* Client Table */}
          <div className="flex-1 flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="flex items-center justify-between px-[20px] py-[16px] border-b border-[var(--border)]">
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">Cost by Client</span>
              <span className="text-[11px] text-[var(--text-muted)]">+ Avg. Clients →</span>
            </div>
            <div className="flex px-[20px] py-[10px] bg-[var(--bg-col-header)] border-b border-[var(--border)]">
              {["CLIENT", "API", "LIVEKIT", "CARTESIA", "DEEPGRAM", "TOTAL"].map((h) => (
                <span key={h} className="text-[11px] font-medium text-[var(--text-muted)] flex-1">{h}</span>
              ))}
            </div>
            {clientRows.map((row, i) => (
              <div key={i} className={`flex items-center px-[20px] py-[14px] ${i < clientRows.length - 1 ? "border-b border-[var(--border)]" : ""}`}>
                <span className="text-[13px] font-medium text-[var(--text-primary)] flex-1">{row.name}</span>
                <span className="text-[13px] text-[var(--text-muted)] flex-1">{row.api}</span>
                <span className="text-[13px] text-[var(--text-primary)] flex-1">{row.livekit}</span>
                <span className="text-[13px] text-[var(--text-primary)] flex-1">{row.cartesia}</span>
                <span className="text-[13px] text-[var(--text-primary)] flex-1">{row.deepgram}</span>
                <span className={`text-[13px] font-semibold flex-1 ${row.highlight ? "text-[var(--accent-blue)]" : "text-[var(--text-primary)]"}`}>{row.total}</span>
              </div>
            ))}
          </div>

          {/* By Service */}
          <div className="w-[260px] flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="flex items-center justify-between px-[18px] py-[14px] border-b border-[var(--border)]">
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">By Service</span>
              <span className="text-[11px] text-[var(--text-muted)]">Feb 2026</span>
            </div>
            <div className="flex flex-col gap-[14px] p-[18px]">
              {services.map((svc) => (
                <div key={svc.name} className="flex flex-col gap-[6px]">
                  <div className="flex justify-between items-center">
                    <span className="text-[12px] text-[var(--text-muted)]">{svc.name}</span>
                    <span className="text-[12px] font-medium text-[var(--text-primary)]">{svc.amount}</span>
                  </div>
                  <div className="h-[4px] bg-[var(--border)] w-full">
                    <div className="h-full" style={{ width: `${svc.bar}%`, backgroundColor: svc.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Budget */}
          <div className="w-[280px] flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="flex items-center justify-between px-[20px] py-[16px]">
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">Monthly Budget</span>
              <Info size={13} className="text-[var(--text-muted)] opacity-50" />
            </div>
            <div className="flex flex-col gap-[12px] px-[20px] pb-[20px]">
              <span className="text-[24px] font-bold text-[var(--text-primary)]">$842.50</span>
              <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">of $1,000 monthly budget used<br />$157.50 remaining · 10 days left</p>
              <div className="h-[6px] bg-[var(--border)] w-full">
                <div className="h-full bg-[var(--accent-blue)]" style={{ width: "84.25%" }} />
              </div>
              <span className="text-[11px] text-[var(--yellow-warn)]">84.3% budget consumed</span>
            </div>
          </div>
        </div>

        {/* Insights Row */}
        <div className="flex gap-[16px] w-full">
          {/* Wallet */}
          <div className="w-[290px] flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="flex items-center justify-between px-[18px] py-[14px] border-b border-[var(--border)]">
              <div className="flex items-center gap-[6px]">
                <Wallet size={13} className="text-[var(--text-muted)]" />
                <span className="text-[13px] font-semibold text-[var(--text-primary)]">My Wallet</span>
              </div>
              <RefreshCw size={12} className="text-[var(--text-muted)]" />
            </div>
            <div className="flex flex-col gap-[10px] px-[18px] py-[12px] pb-[18px]">
              <span className="text-[22px] font-bold text-[var(--text-primary)]">$1,000.00</span>
              <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">Auto top-up at $200 for LiveKit, Cartesia, and Deepgram</p>
              <div className="flex flex-col gap-[6px] mt-[4px]">
                <div className="flex justify-between">
                  <span className="text-[12px] text-[var(--text-muted)]">LiveKit Cloud</span>
                  <span className="text-[12px] text-[var(--green-positive)]">+$2,500.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[12px] text-[var(--text-muted)]">Deepgram STT</span>
                  <span className="text-[12px] text-[var(--text-primary)]">$842.50</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[12px] text-[var(--text-muted)]">Available</span>
                  <span className="text-[12px] text-[var(--text-muted)]">$1,657.50</span>
                </div>
              </div>
            </div>
          </div>

          {/* Expense Risk */}
          <div className="w-[290px] flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="flex items-center justify-between px-[18px] py-[14px] border-b border-[var(--border)]">
              <div className="flex items-center gap-[6px]">
                <AlertTriangle size={13} className="text-[var(--yellow-warn)]" />
                <span className="text-[13px] font-semibold text-[var(--text-primary)]">Expense Risk</span>
              </div>
              <span className="text-[11px] text-[#EF4444] font-medium">HIGH</span>
            </div>
            <div className="flex flex-col gap-[8px] px-[14px] py-[10px] pb-[14px]">
              {riskItems.map((item) => (
                <div key={item.label} className="flex flex-col gap-[4px]">
                  <div className="flex justify-between">
                    <span className="text-[12px] text-[var(--text-muted)]">{item.label}</span>
                    <span className="text-[12px] font-medium text-[var(--text-primary)]">{item.value}</span>
                  </div>
                  <div className="h-[3px] bg-[var(--border)] w-full">
                    <div className="h-full" style={{ width: `${item.pct}%`, backgroundColor: item.color }} />
                  </div>
                </div>
              ))}
              <div className="mt-[4px] pt-[8px] border-t border-[var(--border)]">
                <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">Budget 84.3% · On track for $1,000 over<br />budget this month. Alert rules triggered.</p>
              </div>
            </div>
          </div>

          {/* Daily Expense Trend */}
          <div className="flex-1 flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="flex items-center justify-between px-[18px] py-[14px] border-b border-[var(--border)]">
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">Daily Expense Trend</span>
              <div className="flex items-center gap-[8px]">
                <span className="text-[12px] font-semibold text-[var(--text-primary)]">$842.50 total</span>
                <span className="text-[11px] text-[var(--text-muted)]">Last 7 days</span>
              </div>
            </div>
            <div className="flex flex-col gap-[12px] px-[18px] py-[14px] pb-[18px] flex-1">
              <p className="text-[11px] text-[var(--text-muted)]">Vertical axis = daily spend estimate</p>
              {/* Bar Chart */}
              <div className="flex items-end gap-[12px] h-[80px] w-full">
                {trendDays.map((d) => (
                  <div key={d.day} className="flex flex-col items-center gap-[4px] flex-1">
                    <div
                      className="w-full bg-[var(--accent-blue)] opacity-80"
                      style={{ height: `${d.val}%` }}
                    />
                    <span className="text-[10px] text-[var(--text-muted)]">{d.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Charges Table */}
        <div className="flex flex-col bg-[var(--bg-card)] border border-[var(--border)] w-full">
          <div className="flex items-center justify-between px-[20px] py-[16px] border-b border-[var(--border)]">
            <span className="text-[14px] font-semibold text-[var(--text-primary)]">Recent Charges</span>
            <span className="text-[12px] text-[var(--text-muted)] cursor-pointer hover:text-[var(--text-primary)]">View all →</span>
          </div>
          {/* Column Headers */}
          <div className="flex px-[20px] py-[10px] bg-[var(--bg-col-header)] border-b border-[var(--border)]">
            <span className="text-[11px] font-medium text-[var(--text-muted)] w-[200px]">SERVICE</span>
            <span className="text-[11px] font-medium text-[var(--text-muted)] flex-1">DESCRIPTION</span>
            <span className="text-[11px] font-medium text-[var(--text-muted)] w-[120px]">AMOUNT</span>
            <span className="text-[11px] font-medium text-[var(--text-muted)] w-[100px]">STATUS</span>
          </div>
          {recentCharges.map((row, i) => (
            <div key={i} className={`flex items-center px-[20px] py-[14px] ${i < recentCharges.length - 1 ? "border-b border-[var(--border)]" : ""}`}>
              <span className="text-[13px] font-medium text-[var(--text-primary)] w-[200px]">{row.service}</span>
              <span className="text-[13px] text-[var(--text-muted)] flex-1">{row.desc}</span>
              <span className="text-[13px] font-semibold text-[var(--text-primary)] w-[120px]">{row.amount}</span>
              <div className="w-[100px]">
                <StatusBadge status={row.status} />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
