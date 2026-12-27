import { COL, db } from "./config";

export interface Tier { count: number; bonusPaise: number }

export interface ExtraCfg {
  penalties: {
    enabled: boolean;
    cancelAfterAcceptPaise: number;
    missedOffersBeforeOffline: number;
    autoSuspendCancelRatePct: number;
    minOrdersForRate: number;
    suspendHours: number;
  };
  gps: { enabled: boolean; maxSpeedKmh: number; maxJumpKm: number; strikesToFlag: number; blockOnFlag: boolean };
  docs: { enabled: boolean; warnDays: number; blockOnExpiry: boolean };
  heatmap: { enabled: boolean; windowMinutes: number; cellKm: number; minOrders: number };
  incentives: { enabled: boolean; daily: Tier[]; weekly: Tier[] };
}

const DEFAULTS: ExtraCfg = {
  penalties: { enabled: false, cancelAfterAcceptPaise: 0, missedOffersBeforeOffline: 0, autoSuspendCancelRatePct: 0, minOrdersForRate: 10, suspendHours: 24 },
  gps: { enabled: false, maxSpeedKmh: 160, maxJumpKm: 5, strikesToFlag: 3, blockOnFlag: true },
  docs: { enabled: false, warnDays: 15, blockOnExpiry: true },
  heatmap: { enabled: false, windowMinutes: 30, cellKm: 1.5, minOrders: 2 },
  incentives: { enabled: false, daily: [], weekly: [] },
};

let cache: { at: number; v: ExtraCfg } | null = null;

export async function getExtraCfg(): Promise<ExtraCfg> {
  if (cache && Date.now() - cache.at < 60_000) return cache.v;
  const d = (await db.collection(COL.erpConfig).doc("captain_extra").get()).data() ?? {};
  const v: ExtraCfg = {
    penalties: { ...DEFAULTS.penalties, ...(d.penalties ?? {}) },
    gps: { ...DEFAULTS.gps, ...(d.gps ?? {}) },
    docs: { ...DEFAULTS.docs, ...(d.docs ?? {}) },
    heatmap: { ...DEFAULTS.heatmap, ...(d.heatmap ?? {}) },
    incentives: {
      enabled: d.incentives?.enabled === true,
      daily: Array.isArray(d.incentives?.daily) ? d.incentives.daily : [],
      weekly: Array.isArray(d.incentives?.weekly) ? d.incentives.weekly : [],
    },
  };
  cache = { at: Date.now(), v };
  return v;
}