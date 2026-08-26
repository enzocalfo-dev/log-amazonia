"use client";

import { useState } from "react";
import { FactorsPanel } from "./FactorsPanel";
import { MapPanel } from "./MapPanel";
import { RouteSuggestions } from "./RouteSuggestions";
import { VesselCard } from "./VesselCard";
import { WeatherCard } from "./WeatherCard";
import { RiverLevelsCard } from "./RiverLevelsCard";
import { DeliveryPerformanceCard } from "./DeliveryPerformanceCard";
import { AlertsCard } from "./AlertsCard";
import { AiAssistantCard } from "./AiAssistantCard";
import {
  ROUTES,
  VESSEL,
  WEATHER,
  RIVER_LEVELS,
  DELIVERY_PERFORMANCE,
  ALERTS,
} from "@/data/mock-data";
import type { RouteData } from "@/types";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function jitterConfianca(routes: RouteData[]): RouteData[] {
  return routes.map((route) => ({
    ...route,
    confianca: clamp(
      route.confianca + Math.round((Math.random() - 0.5) * 12),
      35,
      98,
    ),
  }));
}

export function DashboardShell() {
  const [routes, setRoutes] = useState<RouteData[]>(ROUTES);
  const [selectedId, setSelectedId] = useState<string>(ROUTES[0].id);
  const [recalculando, setRecalculando] = useState(false);

  function handleRecalcular() {
    setRecalculando(true);
    setTimeout(() => {
      setRoutes((prev) => jitterConfianca(prev));
      setRecalculando(false);
    }, 900);
  }

  return (
    <div className="relative h-full min-h-0 w-full flex-1 overflow-hidden">
      <div className="absolute inset-0">
        <MapPanel
          routes={routes}
          selectedId={selectedId}
          onSelect={setSelectedId}
          vessel={VESSEL}
        />
      </div>

      {/* Coluna flutuante esquerda */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-[320px] max-w-[85vw] flex-col gap-3 overflow-y-auto p-3">
        <div className="pointer-events-auto">
          <FactorsPanel onRecalcular={handleRecalcular} recalculando={recalculando} />
        </div>
        <div className="pointer-events-auto">
          <VesselCard vessel={VESSEL} />
        </div>
        <div className="pointer-events-auto">
          <WeatherCard weather={WEATHER} />
        </div>
      </div>

      {/* Coluna flutuante direita */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-[320px] max-w-[85vw] flex-col gap-3 overflow-y-auto p-3">
        <div className="pointer-events-auto">
          <RouteSuggestions routes={routes} selectedId={selectedId} onSelect={setSelectedId} />
        </div>
        <div className="pointer-events-auto">
          <RiverLevelsCard levels={RIVER_LEVELS} />
        </div>
        <div className="pointer-events-auto">
          <DeliveryPerformanceCard data={DELIVERY_PERFORMANCE} />
        </div>
      </div>

      {/* Barra flutuante inferior, entre as duas colunas */}
      <div className="pointer-events-none absolute inset-x-[332px] bottom-0 z-10 flex flex-wrap justify-center gap-3 p-3">
        <div className="pointer-events-auto w-[380px] max-w-full">
          <AlertsCard alerts={ALERTS} onSelectRoute={setSelectedId} />
        </div>
        <div className="pointer-events-auto w-[380px] max-w-full">
          <AiAssistantCard />
        </div>
      </div>
    </div>
  );
}
