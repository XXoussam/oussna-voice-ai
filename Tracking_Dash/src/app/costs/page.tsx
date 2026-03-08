import Sidebar from "@/components/Sidebar";
import { Download, Plus } from "lucide-react";

const spendData = [
  { month: "Sep", value: "$690", pct: 72 },
  { month: "Oct", value: "$740", pct: 77 },
  { month: "Nov", value: "$780", pct: 81 },
  { month: "Dec", value: "$810", pct: 84 },
  { month: "Jan", value: "$831", pct: 87 },
  { month: "Feb", value: "$842", pct: 88, current: true },
];

const costDrivers = [
  { label: "LiveKit room minutes", value: "41%", color: "#6D7CFF" },
  { label: "Cartesia characters", value: "34%", color: "#00C2FF" },
  { label: "Deepgram minutes", value: "25%", color: "#2F9BFF" },
];

const optimizationActions = [
  "Cap idle room sessions after 15 min",
  "Switch low-priority voices to lite tier",
  "Enable STT model routing by confidence",
];

const invoices = [
  { provider: "LiveKit Cloud", period: "Feb 1 - Feb 15", amount: "$312.80", status: "Paid", statusColor: "#34E8C4" },
  { provider: "Cartesia", period: "Feb 1 - Feb 15", amount: "$287.40", status: "Paid", statusColor: "#34E8C4" },
  { provider: "Deepgram", period: "Feb 1 - Feb 15", amount: "$242.30", status: "Pending", statusColor: "#3AA8FF" },
];

export default function CostsPage() {
  return (
    <div className="flex h-full">
      <Sidebar />

      <main className="flex-1 flex flex-col gap-[20px] px-[32px] py-[28px] bg-[var(--bg-page)] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col gap-[4px]">
            <h1 className="text-[22px] font-bold text-[var(--text-primary)] tracking-tight">COST ANALYSIS</h1>
            <p className="text-[13px] text-[var(--text-muted)]">Spend trends by service, client, and budget reaches risks</p>
          </div>
          <div className="flex items-center gap-[12px]">
            <button className="flex items-center gap-[6px] px-[16px] py-[9px] bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-muted)] text-[13px] font-medium hover:text-[var(--text-primary)] transition-colors">
              <Download size={14} />
              EXPORT
            </button>
            <button className="flex items-center gap-[6px] px-[16px] py-[9px] bg-[var(--accent-blue)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity">
              <Plus size={14} />
              + ADD RULE
            </button>
          </div>
        </div>

        {/* Period Filters */}
        <div className="flex items-center gap-[10px]">
          <span className="text-[13px] font-medium text-[var(--text-muted)]">Period:</span>
          <button className="px-[12px] py-[7px] bg-[var(--accent-blue)] text-white text-[12px] font-medium">30</button>
          <button className="px-[12px] py-[7px] bg-[var(--bg-chip)] border border-[var(--border)] text-[var(--text-muted)] text-[12px] hover:text-[var(--text-primary)] transition-colors">90</button>
          <button className="px-[12px] py-[7px] bg-[var(--bg-chip)] border border-[var(--border)] text-[var(--text-muted)] text-[12px] hover:text-[var(--text-primary)] transition-colors">12m</button>
        </div>

        {/* KPI Row */}
        <div className="flex gap-[14px] w-full">
          <div className="flex-1 flex flex-col gap-[8px] px-[18px] py-[16px] bg-[var(--bg-card)] border border-[var(--border)]">
            <span className="text-[12px] font-medium text-[var(--text-muted)]">Monthly Burn</span>
            <span className="text-[24px] font-bold text-[var(--text-primary)]">$842.50</span>
            <span className="text-[12px] font-medium" style={{ color: "#34E8C4" }}>+6.1% vs last month</span>
          </div>
          <div className="flex-1 flex flex-col gap-[8px] px-[18px] py-[16px] bg-[var(--bg-card)] border border-[var(--border)]">
            <span className="text-[12px] font-medium text-[var(--text-muted)]">Projected EOM</span>
            <span className="text-[24px] font-bold text-[var(--text-primary)]">$1,084.20</span>
            <span className="text-[12px] font-medium" style={{ color: "#FCA5A5" }}>$84 above target</span>
          </div>
          <div className="flex-1 flex flex-col gap-[8px] px-[18px] py-[16px] bg-[var(--bg-card)] border border-[var(--border)]">
            <span className="text-[12px] font-medium text-[var(--text-muted)]">Optimization Potential</span>
            <span className="text-[24px] font-bold text-[var(--text-primary)]">$126.40</span>
            <span className="text-[12px] font-medium" style={{ color: "#4CC4FF" }}>11 actions detected</span>
          </div>
        </div>

        {/* Mid Row: Trend + Side Column */}
        <div className="flex gap-[16px] w-full">
          {/* 6-Month Spend Trend */}
          <div className="flex-1 flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="px-[18px] py-[14px] border-b border-[var(--border)]">
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">6-Month Spend Trend</p>
              <p className="text-[11px] text-[var(--text-muted)]">LiveKit + Cartesia + Deepgram</p>
            </div>
            <div className="flex flex-col gap-[8px] px-[18px] py-[14px]">
              {spendData.map((row) => (
                <div key={row.month} className="flex items-center gap-[10px]">
                  <span className="text-[11px] text-[var(--text-muted)] w-[40px]">{row.month}</span>
                  <div className="flex-1 h-[8px] bg-[var(--bg-chip)]">
                    <div
                      className="h-full"
                      style={{
                        width: `${row.pct}%`,
                        backgroundColor: row.current ? "#38B6FF" : "#00AFFF",
                      }}
                    />
                  </div>
                  <span className="text-[11px] text-[#A8BEDD] w-[50px] text-right">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Side Column */}
          <div className="w-[300px] flex flex-col gap-[16px]">
            {/* Cost Drivers */}
            <div className="flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
              <div className="px-[18px] py-[14px] border-b border-[var(--border)]">
                <p className="text-[14px] font-semibold text-[var(--text-primary)]">Cost Drivers</p>
                <p className="text-[11px] text-[var(--text-muted)]">Top contributors this month</p>
              </div>
              <div className="flex flex-col gap-[10px] px-[18px] py-[14px]">
                {costDrivers.map((d) => (
                  <div key={d.label} className="flex justify-between items-center">
                    <span className="text-[12px] text-[#A8BEDD]">{d.label}</span>
                    <span className="text-[12px] font-semibold" style={{ color: d.color }}>{d.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Optimization Actions */}
            <div className="flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
              <div className="px-[18px] py-[14px] border-b border-[var(--border)]">
                <p className="text-[14px] font-semibold text-[var(--text-primary)]">Optimization Actions</p>
                <p className="text-[11px] text-[var(--text-muted)]">Potential monthly savings: $126.40</p>
              </div>
              <div className="flex flex-col gap-[10px] px-[18px] py-[14px]">
                {optimizationActions.map((action, i) => (
                  <div key={i} className="px-[12px] py-[10px] bg-[var(--bg-chip)]">
                    <span className="text-[12px] text-[#A8BEDD]">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Invoices by Provider */}
        <div className="flex flex-col bg-[var(--bg-card)] border border-[var(--border)] w-full">
          <div className="px-[18px] py-[14px] border-b border-[var(--border)]">
            <p className="text-[14px] font-semibold text-[var(--text-primary)]">Invoices by Provider</p>
            <p className="text-[11px] text-[var(--text-muted)]">Latest billing cycles</p>
          </div>
          {/* Column Headers */}
          <div className="flex px-[18px] py-[10px] bg-[var(--bg-col-header)] border-b border-[var(--border)]">
            <span className="text-[11px] font-medium text-[var(--text-muted)] w-[180px]">PROVIDER</span>
            <span className="text-[11px] font-medium text-[var(--text-muted)] w-[180px]">PERIOD</span>
            <span className="text-[11px] font-medium text-[var(--text-muted)] w-[160px]">AMOUNT</span>
            <span className="text-[11px] font-medium text-[var(--text-muted)] w-[120px]">STATUS</span>
          </div>
          {invoices.map((inv, i) => (
            <div key={i} className={`flex items-center px-[18px] py-[12px] ${i < invoices.length - 1 ? "border-b border-[var(--border)]" : ""}`}>
              <span className="text-[13px] text-[var(--text-primary)] w-[180px]">{inv.provider}</span>
              <span className="text-[13px] text-[#A8BEDD] w-[180px]">{inv.period}</span>
              <span className="text-[13px] font-semibold text-[var(--text-primary)] w-[160px]">{inv.amount}</span>
              <span className="text-[13px] font-semibold w-[120px]" style={{ color: inv.statusColor }}>{inv.status}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
