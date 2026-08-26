"use client";

import { useMemo, useState } from "react";
import DeckGL from "@deck.gl/react";
import { PathLayer, ScatterplotLayer, TextLayer } from "@deck.gl/layers";
import type { PickingInfo } from "@deck.gl/core";
import { Map as MapLibreMap } from "react-map-gl/maplibre";
import type { StyleSpecification } from "maplibre-gl";
import { Satellite, Moon } from "lucide-react";
import clsx from "clsx";
import "maplibre-gl/dist/maplibre-gl.css";
import type { RouteData, Vessel } from "@/types";

type BasemapId = "escuro" | "satelite";

// Estilos raster simples (em vez de estilos vetoriais remotos) — evita depender de
// parsing de MVT em web worker, que se mostrou frágil em alguns navegadores/sandboxes.
const MAP_STYLES: Record<BasemapId, StyleSpecification> = {
  escuro: {
    version: 8,
    sources: {
      "carto-dark": {
        type: "raster",
        tiles: [
          "https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
          "https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
          "https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
          "https://d.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png",
        ],
        tileSize: 256,
        attribution: "© OpenStreetMap contributors © CARTO",
      },
    },
    layers: [{ id: "carto-dark-layer", type: "raster", source: "carto-dark" }],
  },
  satelite: {
    version: 8,
    sources: {
      "esri-satelite": {
        type: "raster",
        tiles: [
          "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        ],
        tileSize: 256,
        attribution: "Esri, Maxar, Earthstar Geographics",
      },
    },
    layers: [{ id: "esri-satelite-layer", type: "raster", source: "esri-satelite" }],
  },
};

const INITIAL_VIEW_STATE = {
  longitude: -63.5,
  latitude: -2.3,
  zoom: 5.4,
  pitch: 0,
  bearing: 0,
};

const TIPO_LABEL: Record<RouteData["tipo"], string> = {
  prioritaria: "Rota Prioritária",
  secundaria: "Rota Secundária",
  alternativa: "Rota Alternativa",
};

interface MapPanelProps {
  routes: RouteData[];
  selectedId: string;
  onSelect: (id: string) => void;
  vessel: Vessel;
}

export function MapPanel({ routes, selectedId, onSelect, vessel }: MapPanelProps) {
  const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);
  const [basemap, setBasemap] = useState<BasemapId>("escuro");

  const points = useMemo(() => {
    const seen = new Map<string, { nome: string; lng: number; lat: number; tipo: "origem" | "destino" | "parada" }>();
    routes.forEach((route) => {
      seen.set(route.origem.nome, { ...route.origem, tipo: "origem" });
      seen.set(route.destino.nome, { ...route.destino, tipo: "destino" });
      route.paradas.forEach((p) => seen.set(p.nome, { ...p, tipo: "parada" }));
    });
    return Array.from(seen.values());
  }, [routes]);

  const layers = useMemo(() => {
    const pathLayer = new PathLayer<RouteData>({
      id: "rotas",
      data: routes,
      getPath: (d) => d.waypoints,
      getColor: (d) => (d.id === selectedId ? [...d.cor, 255] : [...d.cor, 110]),
      getWidth: (d) => (d.id === selectedId ? 5 : 3),
      widthMinPixels: 2,
      widthMaxPixels: 8,
      pickable: true,
      onClick: (info: PickingInfo<RouteData>) => {
        if (info.object) onSelect(info.object.id);
      },
      updateTriggers: {
        getColor: [selectedId],
        getWidth: [selectedId],
      },
    });

    const pointsLayer = new ScatterplotLayer<(typeof points)[number]>({
      id: "pontos",
      data: points,
      getPosition: (d) => [d.lng, d.lat],
      getFillColor: (d) => (d.tipo === "parada" ? [148, 163, 184, 220] : [241, 245, 249, 235]),
      getRadius: (d) => (d.tipo === "parada" ? 3200 : 4600),
      radiusMinPixels: 4,
      radiusMaxPixels: 10,
      stroked: true,
      getLineColor: [15, 23, 42, 255],
      lineWidthMinPixels: 1.5,
      pickable: false,
    });

    const labelsLayer = new TextLayer<(typeof points)[number]>({
      id: "rotulos",
      data: points,
      getPosition: (d) => [d.lng, d.lat],
      getText: (d) => d.nome,
      getSize: 12,
      getColor: [226, 232, 240, 255],
      getPixelOffset: [0, -14],
      fontFamily: "system-ui, sans-serif",
      fontSettings: { sdf: true },
      outlineWidth: 2,
      outlineColor: [11, 18, 32, 255],
    });

    const vesselLayer = new ScatterplotLayer<Vessel>({
      id: "embarcacao",
      data: [vessel],
      getPosition: (d) => d.posicao,
      getFillColor: [248, 113, 113, 255],
      getRadius: 5200,
      radiusMinPixels: 6,
      radiusMaxPixels: 12,
      stroked: true,
      getLineColor: [255, 255, 255, 255],
      lineWidthMinPixels: 2,
      pickable: false,
    });

    const vesselLabelLayer = new TextLayer<Vessel>({
      id: "embarcacao-rotulo",
      data: [vessel],
      getPosition: (d) => d.posicao,
      getText: (d) => d.id,
      getSize: 12,
      getColor: [248, 113, 113, 255],
      getPixelOffset: [0, 16],
      fontFamily: "system-ui, sans-serif",
      fontSettings: { sdf: true },
      outlineWidth: 2,
      outlineColor: [11, 18, 32, 255],
    });

    return [pathLayer, pointsLayer, labelsLayer, vesselLayer, vesselLabelLayer];
  }, [routes, selectedId, onSelect, points, vessel]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b1420]">
      <DeckGL
        viewState={viewState}
        onViewStateChange={(e) => setViewState(e.viewState as typeof INITIAL_VIEW_STATE)}
        controller
        layers={layers}
        getTooltip={({ object }: PickingInfo<RouteData>) =>
          object && "distanciaKm" in object
            ? {
                text: `${TIPO_LABEL[object.tipo]}\n${object.distanciaKm} km`,
              }
            : null
        }
      >
        <MapLibreMap mapStyle={MAP_STYLES[basemap]} reuseMaps />
      </DeckGL>

      {/* Barra de controles centralizada — evita colidir com as colunas flutuantes
          que ocupam as laterais esquerda/direita do mapa. */}
      <div className="pointer-events-none absolute inset-x-0 top-3 z-20 flex justify-center px-3">
        <div className="pointer-events-auto flex flex-wrap items-center gap-4 rounded-lg bg-[#0b1220]/85 px-3 py-2 text-[11px] text-white/70 backdrop-blur">
          <LegendItem cor="bg-emerald-400" label="Rota Prioritária" />
          <LegendItem cor="bg-blue-400" label="Rota Secundária" />
          <LegendItem cor="bg-amber-400" label="Rota Alternativa" />

          <span className="h-4 w-px bg-white/15" />

          <button
            type="button"
            onClick={() => setBasemap((prev) => (prev === "escuro" ? "satelite" : "escuro"))}
            className={clsx(
              "flex items-center gap-1.5 rounded-md px-2 py-1 font-medium transition-colors",
              basemap === "satelite"
                ? "bg-emerald-400/15 text-emerald-200"
                : "text-white/70 hover:bg-white/10",
            )}
          >
            {basemap === "satelite" ? (
              <>
                <Moon className="h-3.5 w-3.5" /> Mapa Escuro
              </>
            ) : (
              <>
                <Satellite className="h-3.5 w-3.5" /> Ver Satélite
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function LegendItem({ cor, label }: { cor: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-2 w-2 rounded-full ${cor}`} />
      {label}
    </span>
  );
}
