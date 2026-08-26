import type {
  AlertItem,
  DeliveryPerformance,
  FatorAnalisado,
  RiverLevel,
  RouteData,
  Vessel,
  WeatherData,
} from "@/types";

// Coordenadas aproximadas de municípios ribeirinhos do Amazonas. A Rota 1 passa
// por coordenadas reais de cidades ao longo do curso Solimões → Amazonas
// (Codajás, Manacapuru, encontro das águas, Itacoatiara) usadas apenas como
// pontos de passagem geométricos — não aparecem como "paradas" na UI — para que
// o traçado acompanhe o leito real do rio em vez de ligar Tefé a Parintins em
// linha reta. As rotas 2 e 3 (afluentes do Rio Negro, mal mapeados como linha
// contínua em fontes abertas) usam curvas suavizadas no lugar de segmentos retos.
export const ROUTES: RouteData[] = [
  {
    id: "r1",
    tipo: "prioritaria",
    numero: 1,
    origem: { nome: "Tefé", lng: -64.711, lat: -3.354 },
    destino: { nome: "Parintins", lng: -56.735, lat: -2.628 },
    paradas: [{ nome: "Coari", lng: -63.141, lat: -4.085 }],
    waypoints: [
      [-64.711, -3.354],
      [-64.5, -3.28],
      [-64.28, -3.42],
      [-64.05, -3.62],
      [-63.8, -3.78],
      [-63.55, -3.95],
      [-63.141, -4.085],
      [-62.85, -4.02],
      [-62.6, -3.93],
      [-62.055, -3.835],
      [-61.55, -3.7],
      [-61.05, -3.52],
      [-60.62, -3.3],
      [-60.3, -3.2],
      [-60.025, -3.13],
      [-59.55, -3.1],
      [-59.0, -3.12],
      [-58.444, -3.143],
      [-57.95, -2.98],
      [-57.35, -2.75],
      [-56.735, -2.628],
    ],
    distanciaKm: 287,
    etaHoras: 11.5,
    confianca: 92,
    entregas: 87,
    cor: [34, 197, 94],
  },
  {
    id: "r2",
    tipo: "secundaria",
    numero: 2,
    origem: { nome: "Tefé", lng: -64.711, lat: -3.354 },
    destino: { nome: "Barcelos", lng: -62.926, lat: -0.978 },
    paradas: [{ nome: "Santa Isabel do Rio Negro", lng: -65.02, lat: -0.413 }],
    waypoints: [
      [-64.711, -3.354],
      [-64.85, -3.05],
      [-64.95, -2.7],
      [-64.9, -2.4],
      [-64.95, -2.05],
      [-65.0, -1.6],
      [-65.02, -1.1],
      [-65.02, -0.413],
      [-64.75, -0.5],
      [-64.4, -0.62],
      [-64.05, -0.65],
      [-63.6, -0.75],
      [-63.2, -0.88],
      [-62.926, -0.978],
    ],
    distanciaKm: 243,
    etaHoras: 9.25,
    confianca: 78,
    entregas: 64,
    cor: [59, 130, 246],
  },
  {
    id: "r3",
    tipo: "alternativa",
    numero: 3,
    origem: { nome: "Tefé", lng: -64.711, lat: -3.354 },
    destino: { nome: "São Gabriel da Cachoeira", lng: -67.089, lat: -0.13 },
    paradas: [],
    waypoints: [
      [-64.711, -3.354],
      [-64.95, -3.05],
      [-65.25, -2.75],
      [-65.55, -2.45],
      [-65.85, -2.1],
      [-66.15, -1.75],
      [-66.45, -1.4],
      [-66.7, -1.05],
      [-66.9, -0.65],
      [-67.05, -0.35],
      [-67.089, -0.13],
    ],
    distanciaKm: 198,
    etaHoras: 7.66,
    confianca: 61,
    entregas: 42,
    cor: [234, 179, 8],
  },
];

export const VESSEL: Vessel = {
  id: "AGF-02",
  nome: "Voz da Amazônia",
  rotaId: "r1",
  posicao: [-63.9, -3.7],
  velocidadeKmh: 18,
  combustivelPct: 75,
  sinalPct: 82,
  proximoPonto: "Coari",
  etaProximoPonto: "14:20",
  status: "em-transito",
};

export const WEATHER: WeatherData = {
  local: "Tefé - AM",
  tempAtualC: 28,
  condicaoAtual: "nublado",
  chuvaPct: 10,
  ventoKmh: 12,
  umidadePct: 72,
  visibilidadeKm: 10,
  previsao: [
    { hora: "11:00", tempC: 29, condicao: "sol" },
    { hora: "14:00", tempC: 30, condicao: "sol" },
    { hora: "17:00", tempC: 28, condicao: "nublado" },
    { hora: "20:00", tempC: 26, condicao: "chuva" },
    { hora: "23:00", tempC: 25, condicao: "nublado" },
  ],
};

export const RIVER_LEVELS: RiverLevel[] = [
  { nome: "Rio Solimões", variacaoCm: 12, status: "normal" },
  { nome: "Rio Amazonas", variacaoCm: 5, status: "normal" },
  { nome: "Rio Negro", variacaoCm: -8, status: "atencao" },
];

export const DELIVERY_PERFORMANCE: DeliveryPerformance = {
  concluidas: 356,
  emTransito: 68,
  pendentes: 26,
  historico: [40, 44, 42, 48, 52, 55, 58, 60, 63, 68, 72, 79],
};

export const ALERTS: AlertItem[] = [
  {
    id: "a1",
    tipo: "atencao",
    titulo: "Nível do Rio Negro abaixo do normal em Barcelos",
    descricao: "Recomendação da IA: usar rota alternativa",
    hora: "10:20",
    rotaRelacionadaId: "r2",
  },
  {
    id: "a2",
    tipo: "atencao",
    titulo: "Chuva forte prevista em São Gabriel da Cachoeira",
    descricao: "Impacto moderado nas entregas",
    hora: "09:45",
    rotaRelacionadaId: "r3",
  },
  {
    id: "a3",
    tipo: "sucesso",
    titulo: "Sincronização concluída com sucesso",
    descricao: "Dados atualizados via satélite",
    hora: "08:30",
  },
];

export const FATORES_ANALISADOS: FatorAnalisado[] = [
  { nome: "Nível dos rios", atualizadoEm: "10:15" },
  { nome: "Condições climáticas", atualizadoEm: "10:15" },
  { nome: "Tráfego fluvial", atualizadoEm: "10:15" },
  { nome: "Histórico de entregas", atualizadoEm: "10:15" },
  { nome: "Prioridade de cargas", atualizadoEm: "10:15" },
];
