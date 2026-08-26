"use client";

import { CheckCircle2, Loader2, RefreshCw, Sparkles } from "lucide-react";
import { FATORES_ANALISADOS } from "@/data/mock-data";
import { CollapsibleCard } from "./CollapsibleCard";

interface FactorsPanelProps {
  onRecalcular: () => void;
  recalculando: boolean;
}

export function FactorsPanel({ onRecalcular, recalculando }: FactorsPanelProps) {
  return (
    <CollapsibleCard
      icon={<Sparkles className="h-4 w-4 shrink-0 text-emerald-400" />}
      title="Planejamento de Rotas com IA"
    >
      <p className="mb-4 text-xs leading-relaxed text-white/50">
        A inteligência artificial analisa múltiplos fatores e sugeriu as
        melhores rotas para hoje.
      </p>

      <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-white/40">
        Fatores analisados
      </p>
      <ul className="flex flex-col gap-2">
        {FATORES_ANALISADOS.map((fator) => (
          <li
            key={fator.nome}
            className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2 text-xs"
          >
            <span className="flex items-center gap-2 text-white/80">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              {fator.nome}
            </span>
            <span className="text-white/30">
              Atualizado {fator.atualizadoEm}
            </span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onRecalcular}
        disabled={recalculando}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {recalculando ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Recalculando...
          </>
        ) : (
          <>
            <RefreshCw className="h-4 w-4" />
            Recalcular Rotas
          </>
        )}
      </button>
    </CollapsibleCard>
  );
}
