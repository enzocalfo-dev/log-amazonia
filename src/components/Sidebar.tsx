"use client";

import { useState } from "react";
import {
  LayoutGrid,
  Radar,
  Route,
  Package,
  Ship,
  Bell,
  FileBarChart,
  Settings,
  Waves,
} from "lucide-react";
import clsx from "clsx";

const NAV_ITEMS = [
  { id: "visao-geral", label: "Visão Geral", icon: LayoutGrid },
  { id: "monitoramento", label: "Monitoramento", icon: Radar },
  { id: "rotas", label: "Planejamento de Rotas", icon: Route, badge: "IA" },
  { id: "encomendas", label: "Encomendas", icon: Package },
  { id: "embarcacoes", label: "Embarcações", icon: Ship },
  { id: "alertas", label: "Alertas", icon: Bell },
  { id: "relatorios", label: "Relatórios", icon: FileBarChart },
  { id: "configuracoes", label: "Configurações", icon: Settings },
];

export function Sidebar() {
  const [active, setActive] = useState("rotas");

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-white/10 bg-[#0b1220] px-3 py-4 lg:flex">
      <div className="mb-6 flex items-center gap-2 px-2">
        <Waves className="h-6 w-6 text-amber-400" />
        <div>
          <p className="text-sm font-semibold leading-tight text-white">Correios</p>
          <p className="text-[10px] uppercase tracking-wide text-white/40">
            Agência Flutuante
          </p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon, badge }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            className={clsx(
              "flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors",
              active === id
                ? "bg-emerald-500/15 text-emerald-300"
                : "text-white/60 hover:bg-white/5 hover:text-white/90",
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="flex-1 truncate">{label}</span>
            {badge && (
              <span className="rounded bg-emerald-400/20 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                {badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.03] p-3 text-[11px] text-white/40">
        <p>Última sincronização</p>
        <p className="mt-0.5 font-medium text-white/70">Hoje · 10:30</p>
        <p className="mt-0.5">via satélite</p>
      </div>
    </aside>
  );
}
