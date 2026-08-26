import { Satellite, CloudSun, User } from "lucide-react";
import { WEATHER } from "@/data/mock-data";

export function Topbar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#0b1220] px-6 py-3">
      <div>
        <h1 className="text-sm font-semibold tracking-wide text-white">
          PAINEL DE CONTROLE INTELIGENTE
        </h1>
        <p className="text-xs text-white/40">
          Logística fluvial com inteligência artificial
        </p>
      </div>

      <div className="flex items-center gap-6 text-xs text-white/70">
        <div className="flex items-center gap-1.5">
          <Satellite className="h-4 w-4 text-emerald-400" />
          <span>
            Conexão Via Satélite <span className="text-emerald-400">Online</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <CloudSun className="h-4 w-4 text-sky-300" />
          <span>{WEATHER.tempAtualC}°C</span>
          <span className="text-white/40">Parcialmente nublado</span>
        </div>

        <div className="flex items-center gap-2 border-l border-white/10 pl-4">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
            <User className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <p className="text-white/90">Operador</p>
            <p className="text-[10px] text-white/40">Central de Operações</p>
          </div>
        </div>
      </div>
    </header>
  );
}
