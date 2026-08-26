export type RouteTipo = "prioritaria" | "secundaria" | "alternativa";

export interface RoutePoint {
  nome: string;
  lng: number;
  lat: number;
}

export interface RouteData {
  id: string;
  tipo: RouteTipo;
  numero: number;
  origem: RoutePoint;
  destino: RoutePoint;
  paradas: RoutePoint[];
  /** Sequência de coordenadas [lng, lat] usada pelo deck.gl para desenhar o trajeto. */
  waypoints: [number, number][];
  distanciaKm: number;
  etaHoras: number;
  confianca: number;
  entregas: number;
  cor: [number, number, number];
}

export interface Vessel {
  id: string;
  nome: string;
  rotaId: string;
  posicao: [number, number];
  velocidadeKmh: number;
  combustivelPct: number;
  sinalPct: number;
  proximoPonto: string;
  etaProximoPonto: string;
  status: "em-transito" | "parado" | "atracado";
}

export interface WeatherForecastEntry {
  hora: string;
  tempC: number;
  condicao: "sol" | "nublado" | "chuva";
}

export interface WeatherData {
  local: string;
  tempAtualC: number;
  condicaoAtual: "sol" | "nublado" | "chuva";
  chuvaPct: number;
  ventoKmh: number;
  umidadePct: number;
  visibilidadeKm: number;
  previsao: WeatherForecastEntry[];
}

export interface RiverLevel {
  nome: string;
  variacaoCm: number;
  status: "normal" | "atencao" | "critico";
}

export interface DeliveryPerformance {
  concluidas: number;
  emTransito: number;
  pendentes: number;
  historico: number[];
}

export interface AlertItem {
  id: string;
  tipo: "atencao" | "info" | "sucesso";
  titulo: string;
  descricao: string;
  hora: string;
  rotaRelacionadaId?: string;
}

export interface FatorAnalisado {
  nome: string;
  atualizadoEm: string;
}
