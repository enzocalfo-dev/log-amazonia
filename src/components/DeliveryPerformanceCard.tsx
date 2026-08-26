import type { DeliveryPerformance } from "@/types";
import { CollapsibleCard } from "./CollapsibleCard";

const COLOR_CONCLUIDAS = "#34d399";
const COLOR_TRANSITO = "#f59e0b";
const COLOR_PENDENTES = "#ef4444";

function Sparkline({ data }: { data: number[] }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data
    .map((value, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 28 - ((value - min) / range) * 26 - 1;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="h-full w-full">
      <polyline
        points={points}
        fill="none"
        stroke={COLOR_CONCLUIDAS}
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function DeliveryPerformanceCard({ data }: { data: DeliveryPerformance }) {
  const total = data.concluidas + data.emTransito + data.pendentes;
  const pctConcluidas = (data.concluidas / total) * 100;
  const pctTransito = (data.emTransito / total) * 100;
  const cumulative1 = pctConcluidas;
  const cumulative2 = pctConcluidas + pctTransito;

  return (
    <CollapsibleCard title="Desempenho das Entregas">
      <div className="flex items-center gap-4">
        <div
          className="relative h-20 w-20 shrink-0 rounded-full"
          style={{
            background: `conic-gradient(${COLOR_CONCLUIDAS} 0% ${cumulative1}%, ${COLOR_TRANSITO} ${cumulative1}% ${cumulative2}%, ${COLOR_PENDENTES} ${cumulative2}% 100%)`,
          }}
        >
          <div className="absolute inset-[6px] flex flex-col items-center justify-center rounded-full bg-[#0e1729]">
            <span className="text-base font-semibold text-white">
              {Math.round(pctConcluidas)}%
            </span>
            <span className="text-[9px] text-white/40">concluído</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-1.5 text-[11px]">
          <LegendRow cor={COLOR_CONCLUIDAS} label="Entregues" valor={data.concluidas} />
          <LegendRow cor={COLOR_TRANSITO} label="Em trânsito" valor={data.emTransito} />
          <LegendRow cor={COLOR_PENDENTES} label="Pendentes" valor={data.pendentes} />
        </div>
      </div>

      <div className="mt-3 h-8 border-t border-white/10 pt-3">
        <Sparkline data={data.historico} />
      </div>
    </CollapsibleCard>
  );
}

function LegendRow({ cor, label, valor }: { cor: string; label: string; valor: number }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-1.5 text-white/70">
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cor }} />
        {label}
      </span>
      <span className="font-medium text-white">{valor}</span>
    </div>
  );
}
