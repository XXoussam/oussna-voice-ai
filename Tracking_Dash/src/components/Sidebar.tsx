"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  Activity,
  Settings,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/costs", label: "Costs", icon: TrendingUp },
  { href: "/usage", label: "Usage", icon: Activity },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[240px] flex-shrink-0 bg-[var(--bg-sidebar)] flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-[10px] px-[20px] py-[24px]">
        <div className="w-[28px] h-[28px] bg-[var(--accent-logo)] flex-shrink-0" />
        <span className="text-[var(--white)] text-[15px] font-semibold">
          AgentTracker
        </span>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-[2px] px-[12px] py-[8px]">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-[10px] px-[12px] py-[10px] transition-colors ${
                active
                  ? "bg-[var(--bg-nav-active)]"
                  : "hover:bg-[var(--bg-nav-active)]/30"
              }`}
            >
              <Icon
                size={17}
                className={active ? "text-[var(--white)]" : "text-[#6B7280]"}
              />
              <span
                className={`text-[14px] ${
                  active
                    ? "text-[var(--white)] font-medium"
                    : "text-[var(--text-muted)] font-normal"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
