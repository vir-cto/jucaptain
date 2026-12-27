// src/types/earnings.ts

/**
 * JUONE ECOSYSTEM
 * JuCaptain
 *
 * Captain Earnings / Settlement Type Contracts
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 *
 * Financial values are authoritative only when produced by the
 * server-side financial engine / ERP-controlled rules.
 *
 * Client-side values are display representations only.
 */

/* -------------------------------------------------------------------------- */
/* CONTRACT VERSION                                                           */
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

/**
 * All financial amounts in the MSD are represented using integer paise.
 */
export type PaiseAmount = number;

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
/* SETTLEMENT PARTY                                                           */
/* -------------------------------------------------------------------------- */

/**
 * The MSD defines settlements using partyType and partyId.
 *
 * Captain is the relevant party type for this application.
 */
export const SETTLEMENT_PARTY_TYPES = [
  "CAPTAIN",
] as const;

export type SettlementPartyType =
  (typeof SETTLEMENT_PARTY_TYPES)[number];

/* -------------------------------------------------------------------------- */
/* FINANCIAL SNAPSHOT                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Financial snapshot fields follow the canonical financial engine names
 * defined in the MSD.
 *
 * Do not calculate these values independently in the UI.
 */
export interface CaptainFinancialSnapshot {
  grossOrderValuePaise: number;

  vendorCommissionPaise: number;

  captainDeliveryEarningPaise: number;

  captainDeductionPaise: number;

  platformFeePaise: number;

  juoneExtraAmountPaise: number;

  gatewayFeePaise: number;

  vendorPayoutPaise: number;

  captainPayoutPaise: number;

  platformMarginPaise: number;

  taxPaise: number;

  discountPaise: number;

  calculationVersion: string;

  calculatedAt: unknown;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN EARNING                                                            */
/* -------------------------------------------------------------------------- */

/**
 * A Captain earning represents the financial result supplied by the
 * authoritative financial service.
 *
 * The source transaction may be a ride, delivery, order assignment,
 * logistics job, or another supported operational transaction.
 */
export interface CaptainEarning {
  captainId: string;

  captainDeliveryEarningPaise: number;

  captainDeductionPaise: number;

  captainPayoutPaise: number;

  financialSnapshot?: CaptainFinancialSnapshot;

  calculationVersion?: string;

  calculatedAt?: unknown;
}

/* -------------------------------------------------------------------------- */
/* EARNING SOURCE                                                             */
/* -------------------------------------------------------------------------- */

export const EARNING_SOURCE_TYPES = [
  "RIDE",
  "ORDER",
  "DELIVERY",
  "BOOKING",
  "LOGISTICS",
  "PACKERS_MOVERS",
] as const;

export type EarningSourceType =
  (typeof EARNING_SOURCE_TYPES)[number];

/**
 * UI/service-level reference to the originating transaction.
 *
 * The canonical transaction ID must be used:
 * rideId / orderId / deliveryId / bookingId, etc.
 */
export interface CaptainEarningReference {
  sourceType: EarningSourceType;

  transactionId: string;

  captainId: string;
}

/* -------------------------------------------------------------------------- */
/* SETTLEMENT TOTALS                                                          */
/* -------------------------------------------------------------------------- */

/**
 * Settlement totals are represented in paise.
 *
 * The exact calculation is produced by the authoritative settlement
 * service and must not be recreated in the Captain client.
 */
export interface CaptainSettlementTotals {
  grossEarningPaise: number;

  deductionPaise: number;

  payoutPaise: number;
}

/* -------------------------------------------------------------------------- */
/* SETTLEMENT                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Canonical settlement information relevant to JuCaptain.
 *
 * MSD:
 * settlementId
 * partyType
 * partyId
 * periodStart
 * periodEnd
 * status
 * totals
 */
export interface CaptainSettlement {
  settlementId: string;

  partyType: SettlementPartyType;

  partyId: string;

  periodStart: unknown;

  periodEnd: unknown;

  status: SettlementStatus;

  totals: CaptainSettlementTotals;

  calculationVersion?: string;

  createdAt?: unknown;

  updatedAt?: unknown;
}

/* -------------------------------------------------------------------------- */
/* SETTLEMENT PAYOUT                                                          */
/* -------------------------------------------------------------------------- */

/**
 * Cashfree payout execution is represented separately from the settlement.
 *
 * Canonical collection:
 * settlement_payouts
 *
 * The Cashfree transfer reference is cashfreeTransferId.
 */
export interface CaptainSettlementPayout {
  payoutId: string;

  settlementId: string;

  cashfreeTransferId?: string;

  status: SettlementStatus;

  amountPaise?: number;

  currency?: "INR";

  createdAt?: unknown;

  updatedAt?: unknown;
}

/* -------------------------------------------------------------------------- */
/* WALLET                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Captain wallet fields come from the Captain master contract.
 */
export interface CaptainWalletBalance {
  captainId: string;

  captainWalletBalancePaise: number;

  captainOutstandingDuePaise: number;

  accountBlockStatus?:
    | "BLOCKED_DUE"
    | null;
}

/* -------------------------------------------------------------------------- */
/* EARNINGS PERIOD                                                            */
/* -------------------------------------------------------------------------- */

export interface EarningsPeriod {
  periodStart: unknown;

  periodEnd: unknown;
}

/* -------------------------------------------------------------------------- */
/* EARNINGS SUMMARY                                                           */
/* -------------------------------------------------------------------------- */

export interface CaptainEarningsSummary {
  captainId: string;

  period?: EarningsPeriod;

  grossEarningPaise: number;

  deductionPaise: number;

  payoutPaise: number;

  settlementCount: number;
}

/* -------------------------------------------------------------------------- */
/* TYPE GUARDS                                                                */
/* -------------------------------------------------------------------------- */

export function isSettlementStatus(
  value: unknown,
): value is SettlementStatus {
  return (
    typeof value === "string" &&
    (
      SETTLEMENT_STATUSES as readonly string[]
    ).includes(value)
  );
}

export function isSettlementPartyType(
  value: unknown,
): value is SettlementPartyType {
  return (
    typeof value === "string" &&
    (
      SETTLEMENT_PARTY_TYPES as readonly string[]
    ).includes(value)
  );
}

export function isEarningSourceType(
  value: unknown,
): value is EarningSourceType {
  return (
    typeof value === "string" &&
    (
      EARNING_SOURCE_TYPES as readonly string[]
    ).includes(value)
  );
}

/* -------------------------------------------------------------------------- */
/* MONEY VALIDATION                                                           */
/* -------------------------------------------------------------------------- */

export function isValidPaiseAmount(
  value: unknown,
): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 0
  );
}

/* -------------------------------------------------------------------------- */
/* EARNING VALIDATION                                                         */
/* -------------------------------------------------------------------------- */

export function isCaptainEarning(
  value: unknown,
): value is CaptainEarning {
  if (
    !value ||
    typeof value !== "object"
  ) {
    return false;
  }

  const earning =
    value as Record<string, unknown>;

  if (
    typeof earning.captainId !==
      "string" ||
    earning.captainId.trim()
      .length === 0
  ) {
    return false;
  }

  if (
    !isValidPaiseAmount(
      earning.captainDeliveryEarningPaise,
    )
  ) {
    return false;
  }

  if (
    !isValidPaiseAmount(
      earning.captainDeductionPaise,
    )
  ) {
    return false;
  }

  if (
    !isValidPaiseAmount(
      earning.captainPayoutPaise,
    )
  ) {
    return false;
  }

  return true;
}

/* -------------------------------------------------------------------------- */
/* SETTLEMENT VALIDATION                                                      */
/* -------------------------------------------------------------------------- */

export function isCaptainSettlement(
  value: unknown,
): value is CaptainSettlement {
  if (
    !value ||
    typeof value !== "object"
  ) {
    return false;
  }

  const settlement =
    value as Record<string, unknown>;

  if (
    typeof settlement.settlementId !==
      "string" ||
    settlement.settlementId.trim()
      .length === 0
  ) {
    return false;
  }

  if (
    !isSettlementPartyType(
      settlement.partyType,
    )
  ) {
    return false;
  }

  if (
    typeof settlement.partyId !==
      "string" ||
    settlement.partyId.trim()
      .length === 0
  ) {
    return false;
  }

  if (
    !isSettlementStatus(
      settlement.status,
    )
  ) {
    return false;
  }

  if (
    !settlement.totals ||
    typeof settlement.totals !==
      "object"
  ) {
    return false;
  }

  const totals =
    settlement.totals as Record<
      string,
      unknown
    >;

  if (
    !isValidPaiseAmount(
      totals.grossEarningPaise,
    )
  ) {
    return false;
  }

  if (
    !isValidPaiseAmount(
      totals.deductionPaise,
    )
  ) {
    return false;
  }

  if (
    !isValidPaiseAmount(
      totals.payoutPaise,
    )
  ) {
    return false;
  }

  return true;
}

/* -------------------------------------------------------------------------- */
/* WALLET GUARDRAIL                                                           */
/* -------------------------------------------------------------------------- */

/**
 * MSD Captain Wallet Guardrail:
 *
 * captainOutstandingDuePaise > 200000
 *
 * => BLOCKED_DUE
 * => availabilityStatus BLOCKED
 * => dispatchEligibility false
 *
 * This helper only evaluates the financial condition.
 * It does not change Firestore or Captain state.
 */
export function exceedsCaptainDueGuardrail(
  captainOutstandingDuePaise: number,
): boolean {
  return (
    captainOutstandingDuePaise >
    200000
  );
}

/* -------------------------------------------------------------------------- */
/* DISPLAY HELPERS                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Converts paise into INR display amount.
 *
 * This is presentation only.
 * It does not perform financial calculation.
 */
export function paiseToRupees(
  amountPaise: number,
): number {
  return amountPaise / 100;
}

/**
 * Formats an INR value for Captain UI.
 */
export function formatPaiseAsInr(
  amountPaise: number,
): string {
  return new Intl.NumberFormat(
    "en-IN",
    {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  ).format(
    paiseToRupees(amountPaise),
  );
}

/* -------------------------------------------------------------------------- */
/* EARNINGS SUMMARY HELPERS                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Builds a display summary from already-authoritative earning records.
 *
 * It does not calculate commissions or platform fees.
 */
export function buildCaptainEarningsSummary(
  captainId: string,
  earnings: readonly CaptainEarning[],
  period?: EarningsPeriod,
): CaptainEarningsSummary {
  let grossEarningPaise = 0;

  let deductionPaise = 0;

  let payoutPaise = 0;

  for (const earning of earnings) {
    if (
      earning.captainId !==
      captainId
    ) {
      continue;
    }

    grossEarningPaise +=
      earning.captainDeliveryEarningPaise;

    deductionPaise +=
      earning.captainDeductionPaise;

    payoutPaise +=
      earning.captainPayoutPaise;
  }

  return {
    captainId,

    period,

    grossEarningPaise,

    deductionPaise,

    payoutPaise,

    settlementCount: 0,
  };
}

/* -------------------------------------------------------------------------- */
/* SETTLEMENT STATUS HELPERS                                                  */
/* -------------------------------------------------------------------------- */

export function isSettlementPending(
  status: SettlementStatus,
): boolean {
  return status === "PENDING";
}

export function isSettlementCalculated(
  status: SettlementStatus,
): boolean {
  return status === "CALCULATED";
}

export function isSettlementApproved(
  status: SettlementStatus,
): boolean {
  return status === "APPROVED";
}

export function isSettlementProcessing(
  status: SettlementStatus,
): boolean {
  return status === "PROCESSING";
}

export function isSettlementPaid(
  status: SettlementStatus,
): boolean {
  return status === "PAID";
}

export function isSettlementFailed(
  status: SettlementStatus,
): boolean {
  return status === "FAILED";
}

export function isSettlementHeld(
  status: SettlementStatus,
): boolean {
  return status === "HELD";
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const earningsTypes = {
  MSD_VERSION,

  CONTRACT_VERSION,

  APP_ID,

  CURRENCY,

  SETTLEMENT_STATUSES,

  SETTLEMENT_PARTY_TYPES,

  EARNING_SOURCE_TYPES,

  isSettlementStatus,

  isSettlementPartyType,

  isEarningSourceType,

  isValidPaiseAmount,

  isCaptainEarning,

  isCaptainSettlement,

  exceedsCaptainDueGuardrail,

  paiseToRupees,

  formatPaiseAsInr,

  buildCaptainEarningsSummary,

  isSettlementPending,

  isSettlementCalculated,

  isSettlementApproved,

  isSettlementProcessing,

  isSettlementPaid,

  isSettlementFailed,

  isSettlementHeld,
};

export default earningsTypes;