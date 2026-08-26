import { ArrowUp, ArrowDown } from "lucide-react";
import clsx from "clsx";
import type { RiverLevel } from "@/types";
import { CollapsibleCard } from "./CollapsibleCard";

const STATUS_LABEL: Record<RiverLevel["status"], string> = {
  normal: "Normal",
  atencao: "Atenção",
  critico: "Crítico",
};

const STATUS_COLOR: Record<RiverLevel["status"], string> = {
  normal: "text-emerald-400",
  atencao: "text-amber-400",
  critico: "text-red-400",
};

export function RiverLevelsCard({ levels }: { levels: RiverLevel[] }) {
  return (
    <CollapsibleCard title="Nível dos Rios">
      <div className="flex flex-col gap-2.5">
        {levels.map((river) => {
          const subindo = river.variacaoCm >= 0;
          return (
            <div
              key={river.nome}
              className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2"
            >
              <span className="text-xs text-white/80">{river.nome}</span>
              <div className="flex items-center gap-3">
                <span
                  className={clsx(
                    "flex items-center gap-1 text-xs font-medium",
                    subindo ? "text-emerald-400" : "text-red-400",
                  )}
                >
                  {subindo ? (
                    <ArrowUp className="h-3 w-3" />
                  ) : (
                    <ArrowDown className="h-3 w-3" />
                  )}
                  {Math.abs(river.variacaoCm)} cm
                </span>
                <span className={clsx("text-[11px]", STATUS_COLOR[river.status])}>
                  {STATUS_LABEL[river.status]}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className="mt-3 w-full rounded-lg border border-white/10 py-2 text-[11px] font-medium text-white/70 transition-colors hover:bg-white/5"
      >
        Ver Mapa Hidrológico
      </button>
    </CollapsibleCard>
  );
}
