import type {
  DashboardStats,
  DonationHistory,
} from "~/api/modules/dashboard";

// shortcut: dados fictícios só para prints de marketing (?demo=1 na visão geral);
// remover este arquivo e o branch de demo do loader quando os prints forem feitos.
const STATS: DashboardStats = {
  range: "7",
  start: "2026-12-10T00:00:00.000Z",
  end: "2026-12-16T23:59:59.999Z",
  totalAmount: 3700,
  totalCount: 102,
  average: 36.27,
  largest: { amount: 150, donorName: "Lucas Almeida", date: "2026-12-15T21:12:00.000Z" },
  previous: { amount: 2792.4, count: 82 },
  deltaAmountPct: 32.5,
  deltaCountPct: 24.1,
  series: [
    { date: "2026-12-10", amount: 245.5, count: 7 },
    { date: "2026-12-11", amount: 512, count: 15 },
    { date: "2026-12-12", amount: 389.9, count: 11 },
    { date: "2026-12-13", amount: 674.3, count: 18 },
    { date: "2026-12-14", amount: 458, count: 13 },
    { date: "2026-12-15", amount: 823.7, count: 22 },
    { date: "2026-12-16", amount: 596.6, count: 16 },
  ],
  peakDay: 5,
  peakHour: 20,
  peakDate: "2026-12-11",
  peakCount: 8,
  modeAmount: 10,
};

const RECENT: DonationHistory[] = [
  {
    id: "demo-1",
    name: "bruninha_gamer",
    amount: 25,
    message: "Boa live! 🔥",
    messageType: "text",
    status: "displayed",
    voiceUrl: null,
    approvedAt: "2026-12-16T21:42:00.000Z",
  },
  {
    id: "demo-2",
    name: "Kaique",
    amount: 50,
    message: "Pra meta da semana, vai!",
    messageType: "text",
    status: "displayed",
    voiceUrl: null,
    approvedAt: "2026-12-16T21:18:00.000Z",
  },
  {
    id: "demo-3",
    name: "Nath",
    amount: 10,
    message: null,
    messageType: "audio",
    status: "paid",
    voiceUrl: "https://cdn.linkpix.com.br/tts/demo-nath.wav",
    approvedAt: "2026-12-16T20:57:00.000Z",
  },
  {
    id: "demo-4",
    name: "pedroplays",
    amount: 15,
    message: "Primeira doação da minha vida kkkk",
    messageType: "text",
    status: "displayed",
    voiceUrl: null,
    approvedAt: "2026-12-16T20:31:00.000Z",
  },
  {
    id: "demo-5",
    name: "Lucas Almeida",
    amount: 150,
    message: "Manda um áudio com voz de robô kkk",
    messageType: "text",
    status: "displayed",
    voiceUrl: null,
    approvedAt: "2026-12-15T21:12:00.000Z",
  },
];

// Só os campos lidos pelo buildChecklist e pelos cards do print importam aqui.
export const DEMO_HOME = {
  stats: STATS,
  insights: STATS,
  recent: RECENT,
  pixKeys: [{}, {}] as readonly unknown[],
  rules: {
    minTextAmount: 5,
    minAudioAmount: 10,
    aiModeration: true,
    customRules: "Sem links ou spam.",
  },
  account: { has2fa: true, verifiedEmail: true },
};
