import { CloudRain, CloudSun, Cloud, Droplets, Wind, Eye } from "lucide-react";
import type { WeatherData, WeatherForecastEntry } from "@/types";
import { CollapsibleCard } from "./CollapsibleCard";

const CONDICAO_ICON: Record<WeatherForecastEntry["condicao"], typeof CloudSun> = {
  sol: CloudSun,
  nublado: Cloud,
  chuva: CloudRain,
};

export function WeatherCard({ weather }: { weather: WeatherData }) {
  const CondicaoAtual = CONDICAO_ICON[weather.condicaoAtual];

  return (
    <CollapsibleCard
      title="Previsão do Tempo"
      headerExtra={
        <span className="shrink-0 text-[11px] text-white/40">{weather.local}</span>
      }
    >
      <div className="mb-3 flex items-center gap-3">
        <CondicaoAtual className="h-9 w-9 text-sky-300" />
        <div>
          <p className="text-2xl font-semibold text-white">{weather.tempAtualC}°C</p>
          <p className="text-[11px] text-white/40">Parcialmente nublado</p>
        </div>
      </div>

      <div className="mb-3 grid grid-cols-3 gap-2 text-center text-[11px]">
        <div className="rounded-lg bg-white/[0.03] py-1.5">
          <p className="flex items-center justify-center gap-1 text-white/40">
            <Droplets className="h-3 w-3" /> Chuva
          </p>
          <p className="font-medium text-white">{weather.chuvaPct}%</p>
        </div>
        <div className="rounded-lg bg-white/[0.03] py-1.5">
          <p className="flex items-center justify-center gap-1 text-white/40">
            <Wind className="h-3 w-3" /> Vento
          </p>
          <p className="font-medium text-white">{weather.ventoKmh} km/h</p>
        </div>
        <div className="rounded-lg bg-white/[0.03] py-1.5">
          <p className="flex items-center justify-center gap-1 text-white/40">
            <Eye className="h-3 w-3" /> Visib.
          </p>
          <p className="font-medium text-white">{weather.visibilidadeKm} km</p>
        </div>
      </div>

      <div className="flex justify-between border-t border-white/10 pt-3 text-center">
        {weather.previsao.map((entry) => {
          const Icon = CONDICAO_ICON[entry.condicao];
          return (
            <div key={entry.hora} className="flex flex-col items-center gap-1">
              <span className="text-[10px] text-white/40">{entry.hora}</span>
              <Icon className="h-4 w-4 text-white/60" />
              <span className="text-[11px] text-white/80">{entry.tempC}°C</span>
            </div>
          );
        })}
      </div>
    </CollapsibleCard>
  );
}
