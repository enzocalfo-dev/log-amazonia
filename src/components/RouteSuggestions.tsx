"use client";

import { BrainCircuit, CheckCircle2 } from "lucide-react";
import clsx from "clsx";
import type { RouteData } from "@/types";
import { CollapsibleCard } from "./CollapsibleCard";

const TIPO_LABEL: Record<RouteData["tipo"], string> = {
  prioritaria: "Prioritária",
  secundaria: "Secundária",
  alternativa: "Alternativa",
};

const TIPO_DOT: Record<RouteData["tipo"], string> = {
  prioritaria: "bg-emerald-400",
  secundaria: "bg-blue-400",
  alternativa: "bg-amber-400",
};

function formatEta(horas: number) {
  const h = Math.floor(horas);
  const m = Math.round((horas - h) * 60);
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

interface RouteSuggestionsProps {
  routes: RouteData[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function RouteSuggestions({
  routes,
  selectedId,
  onSelect,
}: RouteSuggestionsProps) {
  const confiancaMedia = Math.round(
    routes.reduce((acc, r) => acc + r.confianca, 0) / routes.length,
  );

  return (
    <CollapsibleCard
      icon={<BrainCircuit className="h-4 w-4 shrink-0 text-emerald-400" />}
      title="Sugestão da IA"
    >
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="text-white/50">Rotas otimizadas</span>
        <span className="text-white/40">Confiança: {confiancaMedia}%</span>
      </div>

      <div className="flex flex-col gap-2">
        {routes.map((route) => {
          const selected = route.id === selectedId;
          return (
            <button
              key={route.id}
              type="button"
              onClick={() => onSelect(route.id)}
              className={clsx(
                "w-full rounded-lg border px-3 py-2.5 text-left transition-colors",
                selected
                  ? "border-emerald-400/50 bg-emerald-400/[0.08]"
                  : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]",
              )}
            >
              <div className="mb-1 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-medium text-white">
                  <span
                    className={clsx("h-1.5 w-1.5 rounded-full", TIPO_DOT[route.tipo])}
                  />
                  Rota {route.numero} · {TIPO_LABEL[route.tipo]}
                </span>
                {selected && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                )}
              </div>
              <p className="mb-1.5 text-[11px] text-white/60">
                {[route.origem.nome, ...route.paradas.map((p) => p.nome), route.destino.nome].join(
                  " → ",
                )}
              </p>
              <div className="flex items-center justify-between text-[11px] text-white/40">
                <span>{route.distanciaKm} km</span>
                <span>{formatEta(route.etaHoras)}</span>
                <span>{route.entregas} entregas</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-3 border-t border-white/10 pt-3 text-[11px] text-white/40">
        Redução de tempo total{" "}
        <span className="font-semibold text-emerald-400">18%</span>
      </div>
    </CollapsibleCard>
  );
}
