"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import clsx from "clsx";

interface CollapsibleCardProps {
  icon?: ReactNode;
  title: string;
  headerExtra?: ReactNode;
  defaultCollapsed?: boolean;
  children: ReactNode;
  className?: string;
}

export function CollapsibleCard({
  icon,
  title,
  headerExtra,
  defaultCollapsed = true,
  children,
  className,
}: CollapsibleCardProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  return (
    <div
      className={clsx(
        "flex flex-col rounded-xl border border-white/10 bg-[#0e1729]/95 shadow-xl shadow-black/40 backdrop-blur-md",
        className,
      )}
    >
      <div className="flex items-center gap-2 px-4 py-3">
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          className="flex min-w-0 flex-1 items-center gap-2 text-left"
        >
          {icon}
          <h3 className="flex-1 truncate text-xs font-semibold uppercase tracking-wide text-white/70">
            {title}
          </h3>
        </button>

        {headerExtra}

        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          className="shrink-0 rounded-md p-1 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
          aria-label={collapsed ? "Expandir" : "Recolher"}
        >
          {collapsed ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronUp className="h-4 w-4" />
          )}
        </button>
      </div>

      {!collapsed && <div className="min-h-0 flex-1 px-4 pb-4">{children}</div>}
    </div>
  );
}
