"use client";

import { AlertTriangle, Info, CheckCircle2 } from "lucide-react";
import clsx from "clsx";
import type { AlertItem } from "@/types";
import { CollapsibleCard } from "./CollapsibleCard";

const TIPO_ICON: Record<AlertItem["tipo"], typeof AlertTriangle> = {
  atencao: AlertTriangle,
  info: Info,
  sucesso: CheckCircle2,
};

const TIPO_COLOR: Record<AlertItem["tipo"], string> = {
  atencao: "text-amber-400",
  info: "text-sky-400",
  sucesso: "text-emerald-400",
};

interface AlertsCardProps {
  alerts: AlertItem[];
  onSelectRoute: (routeId: string) => void;
}

export function AlertsCard({ alerts, onSelectRoute }: AlertsCardProps) {
  return (
    <CollapsibleCard
      title="Alertas e Notificações"
      headerExtra={
        <button
          type="button"
          onClick={(e) => e.stopPropagation()}
          className="shrink-0 text-[11px] font-medium text-blue-400 hover:text-blue-300"
        >
          Ver Todos
        </button>
      }
    >
      <div className="flex flex-col gap-2">
        {alerts.map((alert) => {
          const Icon = TIPO_ICON[alert.tipo];
          const clicavel = Boolean(alert.rotaRelacionadaId);
          return (
            <div
              key={alert.id}
              role={clicavel ? "button" : undefined}
              tabIndex={clicavel ? 0 : undefined}
              onClick={() =>
                alert.rotaRelacionadaId && onSelectRoute(alert.rotaRelacionadaId)
              }
              className={clsx(
                "flex items-start gap-2.5 rounded-lg bg-white/[0.03] px-3 py-2.5",
                clicavel && "cursor-pointer transition-colors hover:bg-white/[0.06]",
              )}
            >
              <Icon className={clsx("mt-0.5 h-4 w-4 shrink-0", TIPO_COLOR[alert.tipo])} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs text-white/90">{alert.titulo}</p>
                <p className="truncate text-[11px] text-white/40">{alert.descricao}</p>
              </div>
              <span className="shrink-0 text-[10px] text-white/30">{alert.hora}</span>
            </div>
          );
        })}
      </div>
    </CollapsibleCard>
  );
}
