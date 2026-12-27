// src/store/earningsStore.ts

/**
 * JuCaptain Earnings Store
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 * APP_ID: JuCaptain
 *
 * Purpose:
 * - Maintain Captain earnings data for the JuCaptain UI.
 * - Display server-authoritative earning/settlement information.
 * - Track current wallet and outstanding-due information supplied by backend.
 *
 * Important MSD rules:
 * - Client-side financial values are display values only.
 * - Authoritative financial snapshots are generated server-side.
 * - JuERP controls financial rules, commissions, fees and settlements.
 * - Do NOT calculate commission/fees/payouts in this store.
 * - Do NOT hardcode financial percentages.
 * - Money is represented in integer paise.
 */

import type { Unsubscribe } from "firebase/firestore";

/* -------------------------------------------------------------------------- */
/* CONTRACT CONSTANTS                                                         */
/* -------------------------------------------------------------------------- */

export const MSD_VERSION = "1.0.0" as const;

export const CONTRACT_VERSION = "1.0.0" as const;

export const APP_ID = "JuCaptain" as const;

export const CURRENCY = "INR" as const;

/* -------------------------------------------------------------------------- */
/* MONEY                                                                      */
/* -------------------------------------------------------------------------- */

export interface MoneyPaise {
  amountPaise: number;

  currency: "INR";
}

/* -------------------------------------------------------------------------- */
/* FINANCIAL SNAPSHOT                                                         */
/* -------------------------------------------------------------------------- */

/**
 * These fields mirror the financial concepts defined by the MSD.
 *
 * This store does not calculate any of these values.
 */
export interface CaptainFinancialSnapshot {
  grossOrderValuePaise?: number;

  vendorCommissionPaise?: number;

  captainDeliveryEarningPaise?: number;

  captainDeductionPaise?: number;

  platformFeePaise?: number;

  juoneExtraAmountPaise?: number;

  gatewayFeePaise?: number;

  vendorPayoutPaise?: number;

  captainPayoutPaise?: number;

  platformMarginPaise?: number;

  taxPaise?: number;

  discountPaise?: number;

  calculationVersion?: string;

  calculatedAt?: unknown;
}

/* -------------------------------------------------------------------------- */
/* EARNING ENTRY                                                              */
/* -------------------------------------------------------------------------- */

export interface CaptainEarningEntry {
  rideId?: string;

  orderId?: string;

  deliveryId?: string;

  settlementId?: string;

  ledgerEntryId?: string;

  /**
   * Gross earning supplied by the authoritative backend.
   */
  captainDeliveryEarningPaise: number;

  /**
   * Captain-side deductions supplied by the backend.
   */
  captainDeductionPaise: number;

  /**
   * Final payable Captain amount supplied by the backend.
   */
  captainPayoutPaise: number;

  currency: "INR";

  createdAt?: unknown;

  updatedAt?: unknown;

  financialSnapshot?: CaptainFinancialSnapshot;
}

/* -------------------------------------------------------------------------- */
/* SETTLEMENT STATUS                                                          */
/* -------------------------------------------------------------------------- */

export const SETTLEMENT_STATUSES = [
  "PENDING",
  "CALCULATED",
  "APPROVED",
  "PROCESSING",
  "PAID",
  "FAILED",
  "HELD",
] as const;

export type SettlementStatus =
  (typeof SETTLEMENT_STATUSES)[number];

/* -------------------------------------------------------------------------- */
/* SETTLEMENT SUMMARY                                                         */
/* -------------------------------------------------------------------------- */

export interface CaptainSettlementSummary {
  settlementId: string;

  captainId: string;

  periodStart?: unknown;

  periodEnd?: unknown;

  grossEarningPaise: number;

  deductionPaise: number;

  payoutPaise: number;

  status: SettlementStatus;

  calculationVersion?: string;

  createdAt?: unknown;

  updatedAt?: unknown;
}

/* -------------------------------------------------------------------------- */
/* WALLET                                                                     */
/* -------------------------------------------------------------------------- */

export interface CaptainWalletSummary {
  captainWalletBalancePaise: number;

  captainOutstandingDuePaise: number;

  accountBlockStatus?: string;

  currency: "INR";

  updatedAt?: unknown;
}

/* -------------------------------------------------------------------------- */
/* EARNINGS PERIOD                                                            */
/* -------------------------------------------------------------------------- */

export type EarningsPeriod =
  | "TODAY"
  | "WEEK"
  | "MONTH"
  | "ALL";

/* -------------------------------------------------------------------------- */
/* STORE STATE                                                                */
/* -------------------------------------------------------------------------- */

export interface EarningsStoreState {
  captainId: string | null;

  period: EarningsPeriod;

  totalGrossEarningsPaise: number;

  totalDeductionsPaise: number;

  totalPayoutPaise: number;

  wallet: CaptainWalletSummary | null;

  recentEarnings: CaptainEarningEntry[];

  settlements: CaptainSettlementSummary[];

  selectedSettlementId: string | null;

  loading: boolean;

  initialized: boolean;

  connected: boolean;

  error: string | null;

  lastUpdatedAt: number | null;

  earningsListener: Unsubscribe | null;

  settlementListener: Unsubscribe | null;
}

/* -------------------------------------------------------------------------- */
/* INITIAL STATE                                                              */
/* -------------------------------------------------------------------------- */

const initialState: EarningsStoreState = {
  captainId: null,

  period: "TODAY",

  totalGrossEarningsPaise: 0,

  totalDeductionsPaise: 0,

  totalPayoutPaise: 0,

  wallet: null,

  recentEarnings: [],

  settlements: [],

  selectedSettlementId: null,

  loading: false,

  initialized: false,

  connected: false,

  error: null,

  lastUpdatedAt: null,

  earningsListener: null,

  settlementListener: null,
};

/* -------------------------------------------------------------------------- */
/* INTERNAL STATE                                                             */
/* -------------------------------------------------------------------------- */

let state: EarningsStoreState = {
  ...initialState,
};

/* -------------------------------------------------------------------------- */
/* SUBSCRIBERS                                                                */
/* -------------------------------------------------------------------------- */

type EarningsStoreListener =
  (state: EarningsStoreState) => void;

const listeners =
  new Set<EarningsStoreListener>();

function notify(): void {
  const snapshot =
    getEarningsStoreState();

  listeners.forEach(
    (listener) => {
      try {
        listener(snapshot);
      } catch {
        /*
         * One listener must never break
         * the earnings store.
         */
      }
    },
  );
}

/* -------------------------------------------------------------------------- */
/* GET STATE                                                                  */
/* -------------------------------------------------------------------------- */

export function getEarningsStoreState():
  EarningsStoreState {
  return {
    ...state,

    recentEarnings: [
      ...state.recentEarnings,
    ],

    settlements: [
      ...state.settlements,
    ],
  };
}

/* -------------------------------------------------------------------------- */
/* SUBSCRIBE                                                                  */
/* -------------------------------------------------------------------------- */

export function subscribeToEarningsStore(
  listener: EarningsStoreListener,
): () => void {
  listeners.add(listener);

  listener(
    getEarningsStoreState(),
  );

  return () => {
    listeners.delete(listener);
  };
}

/* -------------------------------------------------------------------------- */
/* MONEY VALIDATION                                                           */
/* -------------------------------------------------------------------------- */

function validatePaise(
  value: number,
  fieldName: string,
): void {
  if (
    !Number.isInteger(value) ||
    value < 0
  ) {
    throw new Error(
      `${fieldName} must be a non-negative integer amount in paise.`,
    );
  }
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN ID VALIDATION                                                      */
/* -------------------------------------------------------------------------- */

function validateCaptainId(
  captainId: string,
): void {
  if (
    !captainId ||
    !captainId.trim()
  ) {
    throw new Error(
      "captainId is required.",
    );
  }
}

/* -------------------------------------------------------------------------- */
/* SET CAPTAIN ID                                                             */
/* -------------------------------------------------------------------------- */

export function setEarningsCaptainId(
  captainId: string,
): void {
  validateCaptainId(
    captainId,
  );

  state = {
    ...state,

    captainId:
      captainId.trim(),

    initialized: true,

    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* SET PERIOD                                                                 */
/* -------------------------------------------------------------------------- */

export function setEarningsPeriod(
  period: EarningsPeriod,
): void {
  state = {
    ...state,

    period,

    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* SET LOADING                                                                */
/* -------------------------------------------------------------------------- */

export function setEarningsLoading(
  loading: boolean,
): void {
  state = {
    ...state,

    loading,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* SET CONNECTION                                                             */
/* -------------------------------------------------------------------------- */

export function setEarningsConnection(
  connected: boolean,
): void {
  state = {
    ...state,

    connected,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* SET ERROR                                                                  */
/* -------------------------------------------------------------------------- */

export function setEarningsError(
  error: unknown,
): void {
  const message =
    error instanceof Error
      ? error.message
      : String(error);

  state = {
    ...state,

    loading: false,

    error:
      message ||
      "Unable to load Captain earnings.",
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* CLEAR ERROR                                                                */
/* -------------------------------------------------------------------------- */

export function clearEarningsError(): void {
  state = {
    ...state,

    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* SET WALLET                                                                 */
/* -------------------------------------------------------------------------- */

export function setCaptainWallet(
  wallet: CaptainWalletSummary | null,
): void {
  if (wallet) {
    validatePaise(
      wallet.captainWalletBalancePaise,
      "captainWalletBalancePaise",
    );

    validatePaise(
      wallet.captainOutstandingDuePaise,
      "captainOutstandingDuePaise",
    );
  }

  state = {
    ...state,

    wallet,

    lastUpdatedAt:
      Date.now(),

    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* SET EARNINGS                                                               */
/* -------------------------------------------------------------------------- */

export function setCaptainEarnings(
  entries: CaptainEarningEntry[],
): void {
  entries.forEach(
    (entry) => {
      validatePaise(
        entry.captainDeliveryEarningPaise,
        "captainDeliveryEarningPaise",
      );

      validatePaise(
        entry.captainDeductionPaise,
        "captainDeductionPaise",
      );

      validatePaise(
        entry.captainPayoutPaise,
        "captainPayoutPaise",
      );
    },
  );

  /*
   * These totals are aggregation of server-provided
   * earning records for display only.
   *
   * No commission rate, fee rate or tax rate is
   * calculated here.
   */
  const totalGross =
    entries.reduce(
      (
        total,
        entry,
      ) =>
        total +
        entry.captainDeliveryEarningPaise,
      0,
    );

  const totalDeductions =
    entries.reduce(
      (
        total,
        entry,
      ) =>
        total +
        entry.captainDeductionPaise,
      0,
    );

  const totalPayout =
    entries.reduce(
      (
        total,
        entry,
      ) =>
        total +
        entry.captainPayoutPaise,
      0,
    );

  state = {
    ...state,

    recentEarnings: [
      ...entries,
    ],

    totalGrossEarningsPaise:
      totalGross,

    totalDeductionsPaise:
      totalDeductions,

    totalPayoutPaise:
      totalPayout,

    initialized: true,

    lastUpdatedAt:
      Date.now(),

    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* ADD / UPDATE EARNING                                                       */
/* -------------------------------------------------------------------------- */

export function upsertCaptainEarning(
  entry: CaptainEarningEntry,
): void {
  validatePaise(
    entry.captainDeliveryEarningPaise,
    "captainDeliveryEarningPaise",
  );

  validatePaise(
    entry.captainDeductionPaise,
    "captainDeductionPaise",
  );

  validatePaise(
    entry.captainPayoutPaise,
    "captainPayoutPaise",
  );

  const identifier =
    entry.rideId ??
    entry.orderId ??
    entry.deliveryId ??
    entry.ledgerEntryId ??
    entry.settlementId;

  if (!identifier) {
    throw new Error(
      "Earning entry requires a canonical transaction identifier.",
    );
  }

  const existingIndex =
    state.recentEarnings.findIndex(
      (item) => {
        const itemIdentifier =
          item.rideId ??
          item.orderId ??
          item.deliveryId ??
          item.ledgerEntryId ??
          item.settlementId;

        return (
          itemIdentifier ===
          identifier
        );
      },
    );

  const entries = [
    ...state.recentEarnings,
  ];

  if (
    existingIndex >= 0
  ) {
    entries[
      existingIndex
    ] = {
      ...entries[
        existingIndex
      ],

      ...entry,
    };
  } else {
    entries.unshift(
      entry,
    );
  }

  setCaptainEarnings(
    entries,
  );
}

/* -------------------------------------------------------------------------- */
/* SETTLEMENTS                                                                */
/* -------------------------------------------------------------------------- */

export function setCaptainSettlements(
  settlements: CaptainSettlementSummary[],
): void {
  settlements.forEach(
    (settlement) => {
      validatePaise(
        settlement.grossEarningPaise,
        "grossEarningPaise",
      );

      validatePaise(
        settlement.deductionPaise,
        "deductionPaise",
      );

      validatePaise(
        settlement.payoutPaise,
        "payoutPaise",
      );

      if (
        !SETTLEMENT_STATUSES.includes(
          settlement.status,
        )
      ) {
        throw new Error(
          `Unsupported settlement status: ${String(
            settlement.status,
          )}`,
        );
      }
    },
  );

  state = {
    ...state,

    settlements: [
      ...settlements,
    ],

    initialized: true,

    lastUpdatedAt:
      Date.now(),

    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* UPSERT SETTLEMENT                                                          */
/* -------------------------------------------------------------------------- */

export function upsertCaptainSettlement(
  settlement: CaptainSettlementSummary,
): void {
  validatePaise(
    settlement.grossEarningPaise,
    "grossEarningPaise",
  );

  validatePaise(
    settlement.deductionPaise,
    "deductionPaise",
  );

  validatePaise(
    settlement.payoutPaise,
    "payoutPaise",
  );

  if (
    !SETTLEMENT_STATUSES.includes(
      settlement.status,
    )
  ) {
    throw new Error(
      `Unsupported settlement status: ${String(
        settlement.status,
      )}`,
    );
  }

  const settlements = [
    ...state.settlements,
  ];

  const index =
    settlements.findIndex(
      (item) =>
        item.settlementId ===
        settlement.settlementId,
    );

  if (
    index >= 0
  ) {
    settlements[index] =
      {
        ...settlements[index],
        ...settlement,
      };
  } else {
    settlements.unshift(
      settlement,
    );
  }

  setCaptainSettlements(
    settlements,
  );
}

/* -------------------------------------------------------------------------- */
/* SELECT SETTLEMENT                                                          */
/* -------------------------------------------------------------------------- */

export function selectSettlement(
  settlementId: string | null,
): void {
  if (
    settlementId &&
    !state.settlements.some(
      (settlement) =>
        settlement.settlementId ===
        settlementId,
    )
  ) {
    throw new Error(
      "Settlement does not exist in the current store.",
    );
  }

  state = {
    ...state,

    selectedSettlementId:
      settlementId,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* SELECTED SETTLEMENT                                                        */
/* -------------------------------------------------------------------------- */

export function getSelectedSettlement():
  CaptainSettlementSummary | null {
  if (
    !state.selectedSettlementId
  ) {
    return null;
  }

  return (
    state.settlements.find(
      (settlement) =>
        settlement.settlementId ===
        state.selectedSettlementId,
    ) ??
    null
  );
}

/* -------------------------------------------------------------------------- */
/* TOTALS                                                                     */
/* -------------------------------------------------------------------------- */

export function getTotalGrossEarningsPaise(): number {
  return state.totalGrossEarningsPaise;
}

export function getTotalDeductionsPaise(): number {
  return state.totalDeductionsPaise;
}

export function getTotalPayoutPaise(): number {
  return state.totalPayoutPaise;
}

/* -------------------------------------------------------------------------- */
/* WALLET TOTALS                                                              */
/* -------------------------------------------------------------------------- */

export function getWalletBalancePaise(): number {
  return (
    state.wallet
      ?.captainWalletBalancePaise ??
    0
  );
}

export function getOutstandingDuePaise(): number {
  return (
    state.wallet
      ?.captainOutstandingDuePaise ??
    0
  );
}

/* -------------------------------------------------------------------------- */
/* DUE GUARD                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * MSD guardrail:
 *
 * outstanding due > ₹2,000
 * => BLOCKED_DUE
 * => availability BLOCKED
 * => dispatch eligibility false
 *
 * The store only reads/reports the server-provided value.
 * It does not itself block the Captain.
 */
export function hasOutstandingDue(): boolean {
  return (
    getOutstandingDuePaise() >
    0
  );
}

export function isCaptainBlockedDue(): boolean {
  return (
    state.wallet
      ?.accountBlockStatus ===
    "BLOCKED_DUE"
  );
}

/* -------------------------------------------------------------------------- */
/* FORMATTING                                                                 */
/* -------------------------------------------------------------------------- */

export function paiseToRupees(
  amountPaise: number,
): number {
  validatePaise(
    amountPaise,
    "amountPaise",
  );

  return (
    amountPaise / 100
  );
}

export function formatPaise(
  amountPaise: number,
): string {
  validatePaise(
    amountPaise,
    "amountPaise",
  );

  return new Intl.NumberFormat(
    "en-IN",
    {
      style: "currency",

      currency: "INR",

      minimumFractionDigits: 2,

      maximumFractionDigits: 2,
    },
  ).format(
    amountPaise / 100,
  );
}

/* -------------------------------------------------------------------------- */
/* GET EARNINGS                                                               */
/* -------------------------------------------------------------------------- */

export function getCaptainEarnings():
  CaptainEarningEntry[] {
  return [
    ...state.recentEarnings,
  ];
}

/* -------------------------------------------------------------------------- */
/* GET SETTLEMENTS                                                            */
/* -------------------------------------------------------------------------- */

export function getCaptainSettlements():
  CaptainSettlementSummary[] {
  return [
    ...state.settlements,
  ];
}

/* -------------------------------------------------------------------------- */
/* SET LISTENERS                                                              */
/* -------------------------------------------------------------------------- */

export function setEarningsListener(
  unsubscribe: Unsubscribe | null,
): void {
  if (
    state.earningsListener &&
    state.earningsListener !==
      unsubscribe
  ) {
    try {
      state.earningsListener();
    } catch {
      // Ignore cleanup errors.
    }
  }

  state = {
    ...state,

    earningsListener:
      unsubscribe,
  };

  notify();
}

export function setSettlementListener(
  unsubscribe: Unsubscribe | null,
): void {
  if (
    state.settlementListener &&
    state.settlementListener !==
      unsubscribe
  ) {
    try {
      state.settlementListener();
    } catch {
      // Ignore cleanup errors.
    }
  }

  state = {
    ...state,

    settlementListener:
      unsubscribe,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* CLEAR LISTENERS                                                            */
/* -------------------------------------------------------------------------- */

export function clearEarningsListeners(): void {
  if (
    state.earningsListener
  ) {
    try {
      state.earningsListener();
    } catch {
      // Ignore cleanup errors.
    }
  }

  if (
    state.settlementListener
  ) {
    try {
      state.settlementListener();
    } catch {
      // Ignore cleanup errors.
    }
  }

  state = {
    ...state,

    earningsListener: null,

    settlementListener: null,

    connected: false,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* RESET                                                                      */
/* -------------------------------------------------------------------------- */

export function resetEarningsStore(): void {
  clearEarningsListeners();

  state = {
    ...initialState,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* DEFAULT STORE                                                              */
/* -------------------------------------------------------------------------- */

const earningsStore = {
  getState:
    getEarningsStoreState,

  subscribe:
    subscribeToEarningsStore,

  setCaptainId:
    setEarningsCaptainId,

  setPeriod:
    setEarningsPeriod,

  setLoading:
    setEarningsLoading,

  setConnection:
    setEarningsConnection,

  setError:
    setEarningsError,

  clearError:
    clearEarningsError,

  setWallet:
    setCaptainWallet,

  setEarnings:
    setCaptainEarnings,

  upsertEarning:
    upsertCaptainEarning,

  setSettlements:
    setCaptainSettlements,

  upsertSettlement:
    upsertCaptainSettlement,

  selectSettlement,

  getSelectedSettlement,

  getTotalGrossEarningsPaise,

  getTotalDeductionsPaise,

  getTotalPayoutPaise,

  getWalletBalancePaise,

  getOutstandingDuePaise,

  hasOutstandingDue,

  isCaptainBlockedDue,

  getEarnings:
    getCaptainEarnings,

  getSettlements:
    getCaptainSettlements,

  setEarningsListener,

  setSettlementListener,

  clearListeners:
    clearEarningsListeners,

  reset:
    resetEarningsStore,

  paiseToRupees,

  formatPaise,
};

export default earningsStore;