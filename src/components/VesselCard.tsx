import { Ship, Fuel, SignalHigh } from "lucide-react";
import type { Vessel } from "@/types";
import { CollapsibleCard } from "./CollapsibleCard";

const STATUS_LABEL: Record<Vessel["status"], string> = {
  "em-transito": "Em trânsito",
  parado: "Parado",
  atracado: "Atracado",
};

export function VesselCard({ vessel }: { vessel: Vessel }) {
  return (
    <CollapsibleCard
      title="Monitoramento em Tempo Real"
      headerExtra={
        <span className="shrink-0 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
          {STATUS_LABEL[vessel.status]}
        </span>
      }
    >
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/5">
          <Ship className="h-5 w-5 text-sky-300" />
        </div>
        <div>
          <p className="text-sm font-medium text-white">{vessel.id}</p>
          <p className="text-[11px] text-white/40">{vessel.nome}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
        <div className="rounded-lg bg-white/[0.03] py-2">
          <p className="text-white/40">Velocidade</p>
          <p className="font-medium text-white">{vessel.velocidadeKmh} km/h</p>
        </div>
        <div className="rounded-lg bg-white/[0.03] py-2">
          <p className="flex items-center justify-center gap-1 text-white/40">
            <Fuel className="h-3 w-3" /> Combustível
          </p>
          <p className="font-medium text-white">{vessel.combustivelPct}%</p>
        </div>
        <div className="rounded-lg bg-white/[0.03] py-2">
          <p className="flex items-center justify-center gap-1 text-white/40">
            <SignalHigh className="h-3 w-3" /> Sinal
          </p>
          <p className="font-medium text-white">Bom</p>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-white/40">
        Próximo ponto:{" "}
        <span className="text-white/70">{vessel.proximoPonto}</span> · ETA{" "}
        {vessel.etaProximoPonto}
      </p>

      <button
        type="button"
        className="mt-3 text-left text-[11px] font-medium text-blue-400 hover:text-blue-300"
      >
        Ver detalhes →
      </button>
    </CollapsibleCard>
  );
}
