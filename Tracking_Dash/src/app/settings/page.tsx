import Sidebar from "@/components/Sidebar";
import { Save, LogOut } from "lucide-react";

const apiKeys = [
  { label: "LiveKit API Key", value: "lk_live_********************************", action: "Rotate" },
  { label: "Cartesia API Key", value: "cart_**********************************", action: "Rotate" },
  { label: "Deepgram API Key", value: "deep_**********************************", action: "Rotate" },
];

const alerts = [
  { label: "Monthly budget alert", badge: "85% threshold", badgeColor: "#4CC4FF" },
  { label: "Daily spend anomaly", badge: "Enabled", badgeColor: "#34E8C4" },
  { label: "Auto-throttle non-critical agents", badge: "On", badgeColor: "#34E8C4" },
];

const billingFields = [
  { label: "Currency", value: "USD ($)" },
  { label: "Billing Cycle", value: "Monthly - Net 7" },
  { label: "Invoice Email", value: "finance@clientworkspace.ai" },
  { label: "PO Number", value: "PO-2026-0219" },
];

const auditLog = [
  { time: "10:18", desc: "Budget threshold changed from 80% to 85%", by: "admin@akaino.ai" },
  { time: "09:44", desc: "Cartesia key rotated for Sarah workspace", by: "ops@akaino.ai" },
  { time: "08:57", desc: "Deepgram fallback model enabled", by: "admin@akaino.ai" },
];

export default function SettingsPage() {
  return (
    <div className="flex h-full">
      <Sidebar />

      <main className="flex-1 flex flex-col gap-[20px] px-[32px] py-[28px] bg-[var(--bg-page)] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col gap-[4px]">
            <h1 className="text-[22px] font-bold text-[var(--text-primary)] tracking-tight">SETTINGS</h1>
            <p className="text-[13px] text-[var(--text-muted)]">Manage API keys, billing, alerts, and billing preferences</p>
          </div>
          <div className="flex items-center gap-[12px]">
            <button className="flex items-center gap-[6px] px-[16px] py-[9px] bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-muted)] text-[13px] font-medium hover:text-[var(--text-primary)] transition-colors">
              <LogOut size={14} />
              AUDIT LOG
            </button>
            <button className="flex items-center gap-[6px] px-[16px] py-[9px] bg-[var(--accent-blue)] text-white text-[13px] font-medium hover:opacity-90 transition-opacity">
              <Save size={14} />
              SAVE CHANGES
            </button>
          </div>
        </div>

        {/* Top Row: Provider Keys + Alerts */}
        <div className="flex gap-[16px] w-full">
          {/* Provider Keys */}
          <div className="flex-1 flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="px-[18px] py-[14px] border-b border-[var(--border)]">
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">Provider Keys</p>
              <p className="text-[11px] text-[var(--text-muted)]">Per-client credential routing</p>
            </div>
            <div className="flex flex-col gap-[10px] px-[18px] py-[14px]">
              {apiKeys.map((key) => (
                <div key={key.label} className="flex items-center gap-[10px]">
                  <span className="text-[12px] text-[#A8BEDD] w-[180px] flex-shrink-0">{key.label}</span>
                  <div className="flex-1 px-[12px] py-[9px] bg-[var(--bg-col-header)]">
                    <span className="text-[12px] text-[var(--text-muted)]">{key.value}</span>
                  </div>
                  <button className="px-[12px] py-[8px] bg-[var(--bg-chip)] border border-[var(--border)] text-[12px] font-medium text-[#A8BEDD] hover:text-[var(--text-primary)] transition-colors flex-shrink-0">
                    {key.action}
                  </button>
                </div>
              ))}
              {/* Webhook Signature */}
              <div className="flex items-center gap-[10px]">
                <span className="text-[12px] text-[#A8BEDD] w-[180px] flex-shrink-0">Webhook Signature</span>
                <div className="flex-1 px-[12px] py-[9px] bg-[var(--bg-col-header)]">
                  <span className="text-[12px] text-[var(--text-muted)]">Enabled for billing and usage events</span>
                </div>
                <span className="text-[12px] font-semibold w-[90px] flex-shrink-0" style={{ color: "#34E8C4" }}>Connected</span>
              </div>
            </div>
          </div>

          {/* Alerts & Thresholds */}
          <div className="flex-1 flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="px-[18px] py-[14px] border-b border-[var(--border)]">
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">Alerts &amp; Thresholds</p>
              <p className="text-[11px] text-[var(--text-muted)]">Prevent runaway costs automatically</p>
            </div>
            <div className="flex flex-col gap-[10px] px-[18px] py-[14px]">
              {alerts.map((alert) => (
                <div key={alert.label} className="flex items-center justify-between">
                  <span className="text-[12px] text-[#A8BEDD]">{alert.label}</span>
                  <div className="px-[10px] py-[6px] bg-[var(--bg-chip)]">
                    <span className="text-[11px] font-semibold" style={{ color: alert.badgeColor }}>{alert.badge}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Billing Prefs + Audit Log */}
        <div className="flex gap-[16px] w-full">
          {/* Billing Preferences */}
          <div className="flex-1 flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="px-[18px] py-[14px] border-b border-[var(--border)]">
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">Billing Preferences</p>
              <p className="text-[11px] text-[var(--text-muted)]">Invoice and payment configuration</p>
            </div>
            <div className="flex flex-col gap-[10px] px-[18px] py-[14px]">
              {billingFields.map((field) => (
                <div key={field.label} className="flex items-center gap-[10px]">
                  <span className="text-[12px] text-[#A8BEDD] w-[180px] flex-shrink-0">{field.label}</span>
                  <div className="flex-1 px-[12px] py-[9px] bg-[var(--bg-col-header)]">
                    <span className="text-[12px] text-[var(--text-muted)]">{field.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Configuration Changes */}
          <div className="flex-1 flex flex-col bg-[var(--bg-card)] border border-[var(--border)]">
            <div className="px-[18px] py-[14px] border-b border-[var(--border)]">
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">Recent Configuration Changes</p>
              <p className="text-[11px] text-[var(--text-muted)]">Last 24 hours</p>
            </div>
            <div className="flex flex-col">
              {auditLog.map((entry, i) => (
                <div key={i} className={`flex items-center gap-[0px] px-[18px] py-[12px] ${i < auditLog.length - 1 ? "border-b border-[var(--border)]" : ""}`}>
                  <span className="text-[11px] text-[var(--text-muted)] w-[70px] flex-shrink-0">{entry.time}</span>
                  <span className="text-[12px] text-[#A8BEDD] flex-1">{entry.desc}</span>
                  <span className="text-[12px] flex-shrink-0 ml-[12px]" style={{ color: "#4CC4FF" }}>{entry.by}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
