// // // // src/utils/currency.ts

// // // /**
// // //  * JUONE ECOSYSTEM
// // //  * JuCaptain
// // //  *
// // //  * Currency / Money Utilities
// // //  *
// // //  * MSD_VERSION: 1.0.0
// // //  * CONTRACT_VERSION: 1.0.0
// // //  *
// // //  * MSD MONEY RULE:
// // //  * - Money is stored as integer amountPaise.
// // //  * - Currency is INR.
// // //  * - Financial calculations are authoritative on the trusted backend.
// // //  *
// // //  * This utility is only for:
// // //  * - Paise <-> Rupee conversion
// // //  * - Formatting
// // //  * - Safe money validation
// // //  *
// // //  * DO NOT use this file for:
// // //  * - Commission calculation
// // //  * - Platform fee calculation
// // //  * - GST calculation
// // //  * - Delivery charge calculation
// // //  * - Settlement calculation
// // //  * - Captain payout calculation
// // //  */

// // // export const MSD_VERSION = "1.0.0" as const;

// // // export const CONTRACT_VERSION = "1.0.0" as const;

// // // export const APP_ID = "JuCaptain" as const;

// // // /* -------------------------------------------------------------------------- */
// // // /* CANONICAL CURRENCY                                                         */
// // // /* -------------------------------------------------------------------------- */

// // // export const CURRENCY = "INR" as const;

// // // export type Currency = typeof CURRENCY;

// // // export const CURRENCY_SYMBOL = "₹" as const;

// // // export const PAISE_PER_RUPEE = 100 as const;

// // // /* -------------------------------------------------------------------------- */
// // // /* MONEY TYPES                                                                */
// // // /* -------------------------------------------------------------------------- */

// // // export interface MoneyPaise {
// // //   amountPaise: number;

// // //   currency: Currency;
// // // }

// // // export interface MoneyRupees {
// // //   amountRupees: number;

// // //   currency: Currency;
// // // }

// // // export type PaiseAmount = number;

// // // /* -------------------------------------------------------------------------- */
// // // /* VALIDATION                                                                 */
// // // /* -------------------------------------------------------------------------- */

// // // export function isValidPaise(
// // //   amountPaise: number,
// // // ): boolean {
// // //   return (
// // //     Number.isSafeInteger(
// // //       amountPaise,
// // //     ) &&
// // //     amountPaise >= 0
// // //   );
// // // }

// // // export function isValidSignedPaise(
// // //   amountPaise: number,
// // // ): boolean {
// // //   return (
// // //     Number.isSafeInteger(
// // //       amountPaise,
// // //     )
// // //   );
// // // }

// // // export function isValidRupeeAmount(
// // //   amountRupees: number,
// // // ): boolean {
// // //   return (
// // //     Number.isFinite(
// // //       amountRupees,
// // //     ) &&
// // //     amountRupees >= 0
// // //   );
// // // }

// // // export function isSupportedCurrency(
// // //   currency: string,
// // // ): currency is Currency {
// // //   return currency === CURRENCY;
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* PAISE → RUPEES                                                             */
// // // /* -------------------------------------------------------------------------- */

// // // export function paiseToRupees(
// // //   amountPaise: number,
// // // ): number {
// // //   if (
// // //     !Number.isFinite(
// // //       amountPaise,
// // //     )
// // //   ) {
// // //     return 0;
// // //   }

// // //   return (
// // //     amountPaise /
// // //     PAISE_PER_RUPEE
// // //   );
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* RUPEES → PAISE                                                             */
// // // /* -------------------------------------------------------------------------- */

// // // /**
// // //  * Converts rupees to integer paise.
// // //  *
// // //  * Example:
// // //  * ₹123.45 → 12345 paise
// // //  */
// // // export function rupeesToPaise(
// // //   amountRupees: number,
// // // ): number {
// // //   if (
// // //     !Number.isFinite(
// // //       amountRupees,
// // //     )
// // //   ) {
// // //     return 0;
// // //   }

// // //   return Math.round(
// // //     amountRupees *
// // //       PAISE_PER_RUPEE,
// // //   );
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* MONEY OBJECTS                                                              */
// // // /* -------------------------------------------------------------------------- */

// // // export function createMoneyPaise(
// // //   amountPaise: number,
// // // ): MoneyPaise {
// // //   if (
// // //     !isValidSignedPaise(
// // //       amountPaise,
// // //     )
// // //   ) {
// // //     throw new Error(
// // //       "amountPaise must be a safe integer.",
// // //     );
// // //   }

// // //   return {
// // //     amountPaise,
// // //     currency: CURRENCY,
// // //   };
// // // }

// // // export function createMoneyRupees(
// // //   amountRupees: number,
// // // ): MoneyRupees {
// // //   if (
// // //     !isValidRupeeAmount(
// // //       amountRupees,
// // //     )
// // //   ) {
// // //     throw new Error(
// // //       "amountRupees must be a valid non-negative number.",
// // //     );
// // //   }

// // //   return {
// // //     amountRupees,
// // //     currency: CURRENCY,
// // //   };
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* MONEY CONVERSION                                                            */
// // // /* -------------------------------------------------------------------------- */

// // // export function moneyPaiseToRupees(
// // //   money: MoneyPaise,
// // // ): MoneyRupees {
// // //   return {
// // //     amountRupees:
// // //       paiseToRupees(
// // //         money.amountPaise,
// // //       ),

// // //     currency: CURRENCY,
// // //   };
// // // }

// // // export function moneyRupeesToPaise(
// // //   money: MoneyRupees,
// // // ): MoneyPaise {
// // //   return {
// // //     amountPaise:
// // //       rupeesToPaise(
// // //         money.amountRupees,
// // //       ),

// // //     currency: CURRENCY,
// // //   };
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* FORMATTING                                                                 */
// // // /* -------------------------------------------------------------------------- */

// // // export interface FormatCurrencyOptions {
// // //   minimumFractionDigits?: number;

// // //   maximumFractionDigits?: number;

// // //   useGrouping?: boolean;
// // // }

// // // /**
// // //  * Formats integer paise as INR.
// // //  *
// // //  * Example:
// // //  * 12345 → ₹123.45
// // //  */
// // // export function formatPaise(
// // //   amountPaise: number,
// // //   options: FormatCurrencyOptions = {},
// // // ): string {
// // //   const amountRupees =
// // //     paiseToRupees(
// // //       amountPaise,
// // //     );

// // //   return formatRupees(
// // //     amountRupees,
// // //     options,
// // //   );
// // // }

// // // /**
// // //  * Formats rupees as INR.
// // //  */
// // // export function formatRupees(
// // //   amountRupees: number,
// // //   options: FormatCurrencyOptions = {},
// // // ): string {
// // //   const {
// // //     minimumFractionDigits = 2,
// // //     maximumFractionDigits = 2,
// // //     useGrouping = true,
// // //   } = options;

// // //   if (
// // //     !Number.isFinite(
// // //       amountRupees,
// // //     )
// // //   ) {
// // //     return `${CURRENCY_SYMBOL}0.00`;
// // //   }

// // //   return new Intl.NumberFormat(
// // //     "en-IN",
// // //     {
// // //       style: "currency",
// // //       currency: CURRENCY,
// // //       minimumFractionDigits,
// // //       maximumFractionDigits,
// // //       useGrouping,
// // //     },
// // //   ).format(
// // //     amountRupees,
// // //   );
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* DISPLAY WITHOUT CURRENCY SYMBOL                                            */
// // // /* -------------------------------------------------------------------------- */

// // // export function formatPaiseAmount(
// // //   amountPaise: number,
// // //   fractionDigits = 2,
// // // ): string {
// // //   const amountRupees =
// // //     paiseToRupees(
// // //       amountPaise,
// // //     );

// // //   if (
// // //     !Number.isFinite(
// // //       amountRupees,
// // //     )
// // //   ) {
// // //     return "0.00";
// // //   }

// // //   return new Intl.NumberFormat(
// // //     "en-IN",
// // //     {
// // //       minimumFractionDigits:
// // //         fractionDigits,

// // //       maximumFractionDigits:
// // //         fractionDigits,
// // //     },
// // //   ).format(
// // //     amountRupees,
// // //   );
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* SIMPLE DISPLAY HELPERS                                                     */
// // // /* -------------------------------------------------------------------------- */

// // // export function formatPaiseCompact(
// // //   amountPaise: number,
// // // ): string {
// // //   if (
// // //     !Number.isFinite(
// // //       amountPaise,
// // //     )
// // //   ) {
// // //     return `${CURRENCY_SYMBOL}0`;
// // //   }

// // //   const amountRupees =
// // //     paiseToRupees(
// // //       amountPaise,
// // //     );

// // //   return new Intl.NumberFormat(
// // //     "en-IN",
// // //     {
// // //       style: "currency",
// // //       currency: CURRENCY,
// // //       maximumFractionDigits: 0,
// // //     },
// // //   ).format(
// // //     amountRupees,
// // //   );
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* SIGNED MONEY DISPLAY                                                       */
// // // /* -------------------------------------------------------------------------- */

// // // export function formatSignedPaise(
// // //   amountPaise: number,
// // // ): string {
// // //   if (
// // //     !Number.isFinite(
// // //       amountPaise,
// // //     )
// // //   ) {
// // //     return `${CURRENCY_SYMBOL}0.00`;
// // //   }

// // //   const absoluteAmount =
// // //     Math.abs(
// // //       amountPaise,
// // //     );

// // //   const formatted =
// // //     formatPaise(
// // //       absoluteAmount,
// // //     );

// // //   if (amountPaise > 0) {
// // //     return `+${formatted}`;
// // //   }

// // //   if (amountPaise < 0) {
// // //     return `-${formatted}`;
// // //   }

// // //   return formatted;
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* MONEY COMPARISON                                                           */
// // // /* -------------------------------------------------------------------------- */

// // // export function isZeroPaise(
// // //   amountPaise: number,
// // // ): boolean {
// // //   return amountPaise === 0;
// // // }

// // // export function isPositivePaise(
// // //   amountPaise: number,
// // // ): boolean {
// // //   return amountPaise > 0;
// // // }

// // // export function isNegativePaise(
// // //   amountPaise: number,
// // // ): boolean {
// // //   return amountPaise < 0;
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* MONEY ARITHMETIC                                                           */
// // // /* -------------------------------------------------------------------------- */

// // // /**
// // //  * These helpers operate on already-authoritative paise values.
// // //  *
// // //  * They do NOT calculate business rules.
// // //  */
// // // export function addPaise(
// // //   first: number,
// // //   second: number,
// // // ): number {
// // //   const result =
// // //     first + second;

// // //   if (
// // //     !Number.isSafeInteger(
// // //       result,
// // //     )
// // //   ) {
// // //     throw new Error(
// // //       "Paise addition exceeded safe integer range.",
// // //     );
// // //   }

// // //   return result;
// // // }

// // // export function subtractPaise(
// // //   first: number,
// // //   second: number,
// // // ): number {
// // //   const result =
// // //     first - second;

// // //   if (
// // //     !Number.isSafeInteger(
// // //       result,
// // //     )
// // //   ) {
// // //     throw new Error(
// // //       "Paise subtraction exceeded safe integer range.",
// // //     );
// // //   }

// // //   return result;
// // // }

// // // /**
// // //  * Multiplies a paise amount by a quantity.
// // //  *
// // //  * Intended for simple UI representation only.
// // //  * Business pricing must remain server-authoritative.
// // //  */
// // // export function multiplyPaise(
// // //   amountPaise: number,
// // //   quantity: number,
// // // ): number {
// // //   if (
// // //     !Number.isSafeInteger(
// // //       amountPaise,
// // //     )
// // //   ) {
// // //     throw new Error(
// // //       "amountPaise must be a safe integer.",
// // //     );
// // //   }

// // //   if (
// // //     !Number.isSafeInteger(
// // //       quantity,
// // //     )
// // //   ) {
// // //     throw new Error(
// // //       "quantity must be a safe integer.",
// // //     );
// // //   }

// // //   const result =
// // //     amountPaise *
// // //     quantity;

// // //   if (
// // //     !Number.isSafeInteger(
// // //       result,
// // //     )
// // //   ) {
// // //     throw new Error(
// // //       "Paise multiplication exceeded safe integer range.",
// // //     );
// // //   }

// // //   return result;
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* ROUNDING                                                                   */
// // // /* -------------------------------------------------------------------------- */

// // // /**
// // //  * Rounds a rupee value to the nearest paise.
// // //  */
// // // export function roundRupeesToPaise(
// // //   amountRupees: number,
// // // ): number {
// // //   return Math.round(
// // //     amountRupees *
// // //       PAISE_PER_RUPEE,
// // //   );
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* INR INPUT PARSING                                                           */
// // // /* -------------------------------------------------------------------------- */

// // // export function parseRupeeInput(
// // //   value: string,
// // // ): number | null {
// // //   const normalized =
// // //     value
// // //       .replace(/₹/g, "")
// // //       .replace(/,/g, "")
// // //       .trim();

// // //   if (
// // //     normalized.length === 0
// // //   ) {
// // //     return null;
// // //   }

// // //   const amount =
// // //     Number(normalized);

// // //   if (
// // //     !Number.isFinite(
// // //       amount,
// // //     ) ||
// // //     amount < 0
// // //   ) {
// // //     return null;
// // //   }

// // //   return amount;
// // // }

// // // export function parseRupeeInputToPaise(
// // //   value: string,
// // // ): number | null {
// // //   const rupees =
// // //     parseRupeeInput(
// // //       value,
// // //     );

// // //   if (rupees === null) {
// // //     return null;
// // //   }

// // //   return rupeesToPaise(
// // //     rupees,
// // //   );
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* SAFE MONEY EXTRACTION                                                       */
// // // /* -------------------------------------------------------------------------- */

// // // export function getAmountPaise(
// // //   money: MoneyPaise | null | undefined,
// // // ): number {
// // //   if (
// // //     !money ||
// // //     !isValidSignedPaise(
// // //       money.amountPaise,
// // //     )
// // //   ) {
// // //     return 0;
// // //   }

// // //   return money.amountPaise;
// // // }

// // // export function getAmountRupees(
// // //   money: MoneyPaise | null | undefined,
// // // ): number {
// // //   return paiseToRupees(
// // //     getAmountPaise(
// // //       money,
// // //     ),
// // //   );
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* DEFAULT EXPORT                                                             */
// // // /* -------------------------------------------------------------------------- */

// // // const currencyUtils = {
// // //   MSD_VERSION,

// // //   CONTRACT_VERSION,

// // //   APP_ID,

// // //   CURRENCY,

// // //   CURRENCY_SYMBOL,

// // //   PAISE_PER_RUPEE,

// // //   isValidPaise,

// // //   isValidSignedPaise,

// // //   isValidRupeeAmount,

// // //   isSupportedCurrency,

// // //   paiseToRupees,

// // //   rupeesToPaise,

// // //   createMoneyPaise,

// // //   createMoneyRupees,

// // //   moneyPaiseToRupees,

// // //   moneyRupeesToPaise,

// // //   formatPaise,

// // //   formatRupees,

// // //   formatPaiseAmount,

// // //   formatPaiseCompact,

// // //   formatSignedPaise,

// // //   isZeroPaise,

// // //   isPositivePaise,

// // //   isNegativePaise,

// // //   addPaise,

// // //   subtractPaise,

// // //   multiplyPaise,

// // //   roundRupeesToPaise,

// // //   parseRupeeInput,

// // //   parseRupeeInputToPaise,

// // //   getAmountPaise,

// // //   getAmountRupees,
// // // };

// // // export default currencyUtils;







































// // import type { FareSnapshot } from "@/hooks/useActiveTrip";

// // const whole = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
// // const exact = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2, maximumFractionDigits: 2 });

// // /** Paise in, rupees out. The ERP already rounded the paise; this only formats. */
// // export function formatPaise(paise: number | null | undefined): string {
// //   const n = Math.round(Number(paise ?? 0));
// //   return n % 100 === 0 ? whole.format(n / 100) : exact.format(n / 100);
// // }

// // /** Converts what the captain typed (toll, damage) to paise. Not a fare calculation. */
// // export function rupeesToPaise(text: string): number {
// //   const n = parseFloat(text);
// //   return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : 0;
// // }

// // export const formatKm = (km: number) => `${Math.round(Number(km) * 10) / 10} km`;

// // export interface FareLine { label: string; value: string; kind?: "total" | "note" }

// // /** Formats the stored fareSnapshot line by line. Nothing is calculated here. */
// // export function fareLines(f: FareSnapshot): FareLine[] {
// //   const lines: FareLine[] = [
// //     { label: f.baseDistanceKm > 0 ? `Base fare (first ${f.baseDistanceKm} km)` : "Base fare", value: formatPaise(f.baseChargePaise) },
// //   ];
// //   if (f.extraKm > 0) lines.push({ label: `Extra distance (${f.extraKm} km)`, value: formatPaise(f.extraKmChargePaise) });
// //   lines.push({ label: "Platform fee", value: formatPaise(f.platformFeePaise) });
// //   lines.push({ label: `GST (${f.gstPercent}%)`, value: formatPaise(f.gstPaise) });
// //   lines.push({ label: "Trip total", value: formatPaise(f.totalPaise), kind: "total" });
// //   lines.push({ label: "Company commission", value: `${f.commissionPercent}%`, kind: "note" });
// //   lines.push({ label: "Waiting", value: `${f.waitFreeMinutes} min free, then ${formatPaise(f.waitPerMinutePaise)}/min`, kind: "note" });
// //   return lines;
// // }










// import type { FareSnapshot } from "@/hooks/useActiveTrip";

// const whole = new Intl.NumberFormat("en-IN", {
//   style: "currency",
//   currency: "INR",
//   maximumFractionDigits: 0,
// });
// const exact = new Intl.NumberFormat("en-IN", {
//   style: "currency",
//   currency: "INR",
//   minimumFractionDigits: 2,
//   maximumFractionDigits: 2,
// });

// /** Paise in, rupees out. The ERP already rounded the paise; this only formats. */
// export function formatPaise(paise: number | null | undefined): string {
//   const n = Math.round(Number(paise ?? 0));
//   return n % 100 === 0 ? whole.format(n / 100) : exact.format(n / 100);
// }

// /** Converts what the captain typed (toll, damage) to paise. Not a fare calculation. */
// export function rupeesToPaise(text: string): number {
//   const n = parseFloat(text);
//   return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : 0;
// }

// export const formatKm = (km: number) => `${Math.round(Number(km) * 10) / 10} km`;

// export interface FareLine {
//   label: string;
//   value: string;
//   kind?: "total" | "note";
// }

// /** Formats the stored fareSnapshot line by line. Nothing is calculated here. */
// export function fareLines(f: FareSnapshot): FareLine[] {
//   const lines: FareLine[] = [];

//   if (f.outstationDays) {
//     lines.push({
//       label: `Driver allowance (${f.outstationDays} day${f.outstationDays > 1 ? "s" : ""})`,
//       value: formatPaise(f.baseChargePaise),
//     });
//     lines.push({
//       label: `Distance (${f.extraKm} km billed)`,
//       value: formatPaise(f.extraKmChargePaise),
//     });
//   } else {
//     lines.push({
//       label: f.baseDistanceKm > 0 ? `Base fare (first ${f.baseDistanceKm} km)` : "Base fare",
//       value: formatPaise(f.baseChargePaise),
//     });
//     if (f.extraKm > 0) {
//       lines.push({
//         label: `Extra distance (${f.extraKm} km)`,
//         value: formatPaise(f.extraKmChargePaise),
//       });
//     }
//   }

//   if (f.surge) {
//     lines.push({
//       label: `${f.surge.label} (+${Math.max(0, f.surge.multiplierPct - 100)}%)`,
//       value: formatPaise(f.surge.surgePaise),
//     });
//   }
//   if (f.helperChargePaise) {
//     lines.push({ label: "Helpers", value: formatPaise(f.helperChargePaise) });
//   }

//   lines.push({
//     label: f.scheduleFeePaise ? "Platform + booking fee" : "Platform fee",
//     value: formatPaise(f.platformFeePaise),
//   });
//   lines.push({
//     label: `GST (${f.gstPercent}%)`,
//     value: formatPaise(f.gstPaise),
//   });
//   lines.push({
//     label: "Trip total",
//     value: formatPaise(f.totalPaise),
//     kind: "total",
//   });
//   lines.push({
//     label: "Company commission",
//     value: `${f.commissionPercent}%`,
//     kind: "note",
//   });
//   lines.push({
//     label: "Waiting",
//     value: `${f.waitFreeMinutes} min free, then ${formatPaise(f.waitPerMinutePaise)}/min`,
//     kind: "note",
//   });

//   return lines;
// }











import type { FareSnapshot } from "@/hooks/useActiveTrip";
import type { TranslationKey } from "@/i18n";

const whole = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const exact = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Paise in, rupees out. The ERP already rounded the paise; this only formats. */
export function formatPaise(paise: number | null | undefined): string {
  const n = Math.round(Number(paise ?? 0));
  return n % 100 === 0 ? whole.format(n / 100) : exact.format(n / 100);
}

/** Converts what the captain typed (toll, damage) to paise. Not a fare calculation. */
export function rupeesToPaise(text: string): number {
  const n = parseFloat(text);
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : 0;
}

export const formatKm = (km: number) =>
  `${Math.round(Number(km) * 10) / 10} km`;

export interface FareLine {
  label: string;
  value: string;
  kind?: "total" | "note";
}

/** Formats the stored fareSnapshot line by line. Nothing is calculated here. */
export function fareLines(
  f: FareSnapshot,
  t: (
    key: TranslationKey,
    params?: Record<string, string | number>
  ) => string
): FareLine[] {
  const lines: FareLine[] = [];

  if (f.outstationDays) {
    lines.push({
      label: t("driverAllowance", { days: f.outstationDays }),
      value: formatPaise(f.baseChargePaise),
    });

    lines.push({
      label: t("distanceBilled", { km: f.extraKm }),
      value: formatPaise(f.extraKmChargePaise),
    });
  } else {
    lines.push({
      label:
        f.baseDistanceKm > 0
          ? t("baseFareFirstKm", { km: f.baseDistanceKm })
          : t("baseFare"),
      value: formatPaise(f.baseChargePaise),
    });

    if (f.extraKm > 0) {
      lines.push({
        label: t("extraDistance", { km: f.extraKm }),
        value: formatPaise(f.extraKmChargePaise),
      });
    }
  }

  if (f.surge) {
    lines.push({
      label: `${f.surge.label} (+${Math.max(
        0,
        f.surge.multiplierPct - 100
      )}%)`,
      value: formatPaise(f.surge.surgePaise),
    });
  }

  if (f.helperChargePaise) {
    lines.push({
      label: t("helpers"),
      value: formatPaise(f.helperChargePaise),
    });
  }

  lines.push({
    label: f.scheduleFeePaise
      ? t("platformBookingFee")
      : t("platformFee"),
    value: formatPaise(f.platformFeePaise),
  });

  lines.push({
    label: t("gst", { percent: f.gstPercent }),
    value: formatPaise(f.gstPaise),
  });

  lines.push({
    label: t("tripTotal"),
    value: formatPaise(f.totalPaise),
    kind: "total",
  });

  lines.push({
    label: t("companyCommission"),
    value: `${f.commissionPercent}%`,
    kind: "note",
  });

  lines.push({
    label: t("waiting"),
    value: t("waitingCharge", {
      minutes: f.waitFreeMinutes,
      amount: formatPaise(f.waitPerMinutePaise),
    }),
    kind: "note",
  });

  return lines;
}
