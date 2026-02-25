"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/",       icon: "🏠", label: "記録" },
  { href: "/weight", icon: "⚖️", label: "体重" },
  { href: "/sleep",  icon: "🌙", label: "睡眠" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "rgba(15,17,23,0.95)",
        backdropFilter: "blur(12px)",
        borderTop: "1px solid var(--border)",
        display: "flex",
        padding: "8px 0",
        zIndex: 100,
      }}
    >
      {NAV_ITEMS.map(({ href, icon, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              padding: 8,
              color: active ? "var(--accent-milk)" : "var(--text-muted)",
              fontSize: 10,
              textDecoration: "none",
              transition: "color 0.2s",
            }}
          >
            <span style={{ fontSize: 22 }}>{icon}</span>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
