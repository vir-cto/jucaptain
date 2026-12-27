 // src/utils/date.ts

/**
 * JUONE ECOSYSTEM
 * JuCaptain
 *
 * Date / Time Utilities
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 *
 * MSD DATE/TIME RULES:
 * - Shared timestamps use createdAt and updatedAt.
 * - Domain timestamps may include paidAt, acceptedAt, deliveredAt, etc.
 * - Firestore Timestamp is the canonical persisted timestamp type.
 *
 * This utility is for:
 * - Timestamp conversion
 * - Date formatting
 * - Relative time display
 * - Date comparison
 * - Safe date parsing
 *
 * It does NOT define business state transitions.
 */

export const MSD_VERSION = "1.0.0" as const;

export const CONTRACT_VERSION = "1.0.0" as const;

export const APP_ID = "JuCaptain" as const;

/* -------------------------------------------------------------------------- */
/* CONSTANTS                                                                  */
/* -------------------------------------------------------------------------- */

export const DEFAULT_LOCALE = "en-IN" as const;

export const DEFAULT_TIME_ZONE =
  "Asia/Kolkata" as const;

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Firestore-compatible Timestamp shape.
 *
 * Kept structural so this utility does not force Firebase imports
 * into every consumer.
 */
export interface FirestoreTimestampLike {
  seconds: number;

  nanoseconds: number;
}

/**
 * Values accepted by the date utilities.
 */
export type DateInput =
  | Date
  | string
  | number
  | FirestoreTimestampLike;

/* -------------------------------------------------------------------------- */
/* FIRESTORE TIMESTAMP DETECTION                                              */
/* -------------------------------------------------------------------------- */

export function isFirestoreTimestamp(
  value: unknown,
): value is FirestoreTimestampLike {
  if (
    !value ||
    typeof value !== "object"
  ) {
    return false;
  }

  const timestamp =
    value as Record<string, unknown>;

  return (
    typeof timestamp.seconds ===
      "number" &&
    typeof timestamp.nanoseconds ===
      "number"
  );
}

/* -------------------------------------------------------------------------- */
/* DATE PARSING                                                                */
/* -------------------------------------------------------------------------- */

export function toDate(
  value: DateInput,
): Date | null {
  if (value instanceof Date) {
    if (
      Number.isNaN(
        value.getTime(),
      )
    ) {
      return null;
    }

    return new Date(
      value.getTime(),
    );
  }

  if (
    isFirestoreTimestamp(value)
  ) {
    const milliseconds =
      value.seconds * 1000 +
      Math.floor(
        value.nanoseconds /
          1_000_000,
      );

    const date =
      new Date(milliseconds);

    return Number.isNaN(
      date.getTime(),
    )
      ? null
      : date;
  }

  if (typeof value === "number") {
    const date =
      new Date(value);

    return Number.isNaN(
      date.getTime(),
    )
      ? null
      : date;
  }

  if (typeof value === "string") {
    const date =
      new Date(value);

    return Number.isNaN(
      date.getTime(),
    )
      ? null
      : date;
  }

  return null;
}

/* -------------------------------------------------------------------------- */
/* SAFE DATE                                                                   */
/* -------------------------------------------------------------------------- */

export function isValidDate(
  value: DateInput,
): boolean {
  return toDate(value) !== null;
}

/* -------------------------------------------------------------------------- */
/* FIRESTORE TIMESTAMP CONVERSION                                             */
/* -------------------------------------------------------------------------- */

export function dateToFirestoreTimestampLike(
  value: DateInput,
): FirestoreTimestampLike | null {
  const date =
    toDate(value);

  if (!date) {
    return null;
  }

  const milliseconds =
    date.getTime();

  const seconds =
    Math.floor(
      milliseconds / 1000,
    );

  const nanoseconds =
    (milliseconds % 1000) *
    1_000_000;

  return {
    seconds,
    nanoseconds,
  };
}

/* -------------------------------------------------------------------------- */
/* ISO FORMAT                                                                  */
/* -------------------------------------------------------------------------- */

export function toISOString(
  value: DateInput,
): string | null {
  const date =
    toDate(value);

  if (!date) {
    return null;
  }

  return date.toISOString();
}

/* -------------------------------------------------------------------------- */
/* DATE FORMATTER                                                              */
/* -------------------------------------------------------------------------- */

export interface DateFormatOptions {
  locale?: string;

  timeZone?: string;

  dateStyle?:
    | "full"
    | "long"
    | "medium"
    | "short";

  timeStyle?:
    | "full"
    | "long"
    | "medium"
    | "short";

  hour12?: boolean;
}

export function formatDate(
  value: DateInput,
  options: DateFormatOptions = {},
): string {
  const date =
    toDate(value);

  if (!date) {
    return "—";
  }

  const {
    locale = DEFAULT_LOCALE,
    timeZone = DEFAULT_TIME_ZONE,
    dateStyle = "medium",
    timeStyle,
    hour12 = true,
  } = options;

  return new Intl.DateTimeFormat(
    locale,
    {
      timeZone,
      dateStyle,
      timeStyle,
      hour12,
    },
  ).format(date);
}

/* -------------------------------------------------------------------------- */
/* DATE ONLY                                                                   */
/* -------------------------------------------------------------------------- */

export function formatDateOnly(
  value: DateInput,
): string {
  return formatDate(
    value,
    {
      dateStyle: "medium",
    },
  );
}

/* -------------------------------------------------------------------------- */
/* TIME ONLY                                                                   */
/* -------------------------------------------------------------------------- */

export function formatTimeOnly(
  value: DateInput,
): string {
  return formatDate(
    value,
    {
      dateStyle: undefined,
      timeStyle: "short",
    },
  );
}

/* -------------------------------------------------------------------------- */
/* DATE + TIME                                                                 */
/* -------------------------------------------------------------------------- */

export function formatDateTime(
  value: DateInput,
): string {
  return formatDate(
    value,
    {
      dateStyle: "medium",
      timeStyle: "short",
    },
  );
}

/* -------------------------------------------------------------------------- */
/* LONG DATE                                                                   */
/* -------------------------------------------------------------------------- */

export function formatLongDate(
  value: DateInput,
): string {
  return formatDate(
    value,
    {
      dateStyle: "long",
    },
  );
}

/* -------------------------------------------------------------------------- */
/* SHORT DATE                                                                  */
/* -------------------------------------------------------------------------- */

export function formatShortDate(
  value: DateInput,
): string {
  return formatDate(
    value,
    {
      dateStyle: "short",
    },
  );
}

/* -------------------------------------------------------------------------- */
/* RELATIVE TIME                                                               */
/* -------------------------------------------------------------------------- */

export interface RelativeTimeOptions {
  locale?: string;

  now?: DateInput;
}

export function formatRelativeTime(
  value: DateInput,
  options: RelativeTimeOptions = {},
): string {
  const date =
    toDate(value);

  if (!date) {
    return "—";
  }

  const now =
    options.now !== undefined
      ? toDate(options.now)
      : new Date();

  if (!now) {
    return "—";
  }

  const differenceMs =
    date.getTime() -
    now.getTime();

  const differenceSeconds =
    Math.round(
      differenceMs / 1000,
    );

  const absoluteSeconds =
    Math.abs(
      differenceSeconds,
    );

  const formatter =
    new Intl.RelativeTimeFormat(
      options.locale ??
        DEFAULT_LOCALE,
      {
        numeric: "auto",
      },
    );

  if (absoluteSeconds < 60) {
    return formatter.format(
      differenceSeconds,
      "second",
    );
  }

  const differenceMinutes =
    Math.round(
      differenceSeconds / 60,
    );

  if (
    Math.abs(
      differenceMinutes,
    ) < 60
  ) {
    return formatter.format(
      differenceMinutes,
      "minute",
    );
  }

  const differenceHours =
    Math.round(
      differenceMinutes / 60,
    );

  if (
    Math.abs(
      differenceHours,
    ) < 24
  ) {
    return formatter.format(
      differenceHours,
      "hour",
    );
  }

  const differenceDays =
    Math.round(
      differenceHours / 24,
    );

  if (
    Math.abs(
      differenceDays,
    ) < 30
  ) {
    return formatter.format(
      differenceDays,
      "day",
    );
  }

  const differenceMonths =
    Math.round(
      differenceDays / 30,
    );

  if (
    Math.abs(
      differenceMonths,
    ) < 12
  ) {
    return formatter.format(
      differenceMonths,
      "month",
    );
  }

  const differenceYears =
    Math.round(
      differenceMonths / 12,
    );

  return formatter.format(
    differenceYears,
    "year",
  );
}

/* -------------------------------------------------------------------------- */
/* DATE COMPARISON                                                             */
/* -------------------------------------------------------------------------- */

export function isBefore(
  first: DateInput,
  second: DateInput,
): boolean {
  const firstDate =
    toDate(first);

  const secondDate =
    toDate(second);

  if (
    !firstDate ||
    !secondDate
  ) {
    return false;
  }

  return (
    firstDate.getTime() <
    secondDate.getTime()
  );
}

export function isAfter(
  first: DateInput,
  second: DateInput,
): boolean {
  const firstDate =
    toDate(first);

  const secondDate =
    toDate(second);

  if (
    !firstDate ||
    !secondDate
  ) {
    return false;
  }

  return (
    firstDate.getTime() >
    secondDate.getTime()
  );
}

export function isSameMoment(
  first: DateInput,
  second: DateInput,
): boolean {
  const firstDate =
    toDate(first);

  const secondDate =
    toDate(second);

  if (
    !firstDate ||
    !secondDate
  ) {
    return false;
  }

  return (
    firstDate.getTime() ===
    secondDate.getTime()
  );
}

/* -------------------------------------------------------------------------- */
/* DIFFERENCE                                                                  */
/* -------------------------------------------------------------------------- */

export function differenceMilliseconds(
  first: DateInput,
  second: DateInput,
): number | null {
  const firstDate =
    toDate(first);

  const secondDate =
    toDate(second);

  if (
    !firstDate ||
    !secondDate
  ) {
    return null;
  }

  return (
    firstDate.getTime() -
    secondDate.getTime()
  );
}

export function differenceSeconds(
  first: DateInput,
  second: DateInput,
): number | null {
  const difference =
    differenceMilliseconds(
      first,
      second,
    );

  if (difference === null) {
    return null;
  }

  return difference / 1000;
}

export function differenceMinutes(
  first: DateInput,
  second: DateInput,
): number | null {
  const difference =
    differenceMilliseconds(
      first,
      second,
    );

  if (difference === null) {
    return null;
  }

  return difference / 60_000;
}

export function differenceHours(
  first: DateInput,
  second: DateInput,
): number | null {
  const difference =
    differenceMilliseconds(
      first,
      second,
    );

  if (difference === null) {
    return null;
  }

  return difference /
    3_600_000;
}

export function differenceDays(
  first: DateInput,
  second: DateInput,
): number | null {
  const difference =
    differenceMilliseconds(
      first,
      second,
    );

  if (difference === null) {
    return null;
  }

  return difference /
    86_400_000;
}

/* -------------------------------------------------------------------------- */
/* DATE START / END                                                            */
/* -------------------------------------------------------------------------- */

export function startOfDay(
  value: DateInput,
): Date | null {
  const date =
    toDate(value);

  if (!date) {
    return null;
  }

  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    0,
    0,
    0,
    0,
  );
}

export function endOfDay(
  value: DateInput,
): Date | null {
  const date =
    toDate(value);

  if (!date) {
    return null;
  }

  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    23,
    59,
    59,
    999,
  );
}

/* -------------------------------------------------------------------------- */
/* DATE ADDITION                                                               */
/* -------------------------------------------------------------------------- */

export function addMilliseconds(
  value: DateInput,
  milliseconds: number,
): Date | null {
  const date =
    toDate(value);

  if (!date) {
    return null;
  }

  return new Date(
    date.getTime() +
      milliseconds,
  );
}

export function addSeconds(
  value: DateInput,
  seconds: number,
): Date | null {
  return addMilliseconds(
    value,
    seconds * 1000,
  );
}

export function addMinutes(
  value: DateInput,
  minutes: number,
): Date | null {
  return addMilliseconds(
    value,
    minutes * 60_000,
  );
}

export function addHours(
  value: DateInput,
  hours: number,
): Date | null {
  return addMilliseconds(
    value,
    hours * 3_600_000,
  );
}

export function addDays(
  value: DateInput,
  days: number,
): Date | null {
  const date =
    toDate(value);

  if (!date) {
    return null;
  }

  const result =
    new Date(date);

  result.setDate(
    result.getDate() +
      days,
  );

  return result;
}

/* -------------------------------------------------------------------------- */
/* CURRENT DATE                                                                */
/* -------------------------------------------------------------------------- */

export function now(): Date {
  return new Date();
}

export function nowISOString(): string {
  return new Date().toISOString();
}

/* -------------------------------------------------------------------------- */
/* UNIX TIMESTAMP                                                              */
/* -------------------------------------------------------------------------- */

export function toUnixMilliseconds(
  value: DateInput,
): number | null {
  const date =
    toDate(value);

  if (!date) {
    return null;
  }

  return date.getTime();
}

export function toUnixSeconds(
  value: DateInput,
): number | null {
  const date =
    toDate(value);

  if (!date) {
    return null;
  }

  return Math.floor(
    date.getTime() / 1000,
  );
}

/* -------------------------------------------------------------------------- */
/* DATE RANGE                                                                  */
/* -------------------------------------------------------------------------- */

export interface DateRange {
  start: Date;

  end: Date;
}

export function createDateRange(
  start: DateInput,
  end: DateInput,
): DateRange | null {
  const startDate =
    toDate(start);

  const endDate =
    toDate(end);

  if (
    !startDate ||
    !endDate
  ) {
    return null;
  }

  return {
    start: startDate,
    end: endDate,
  };
}

export function isWithinDateRange(
  value: DateInput,
  range: DateRange,
): boolean {
  const date =
    toDate(value);

  if (!date) {
    return false;
  }

  return (
    date.getTime() >=
      range.start.getTime() &&
    date.getTime() <=
      range.end.getTime()
  );
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const dateUtils = {
  MSD_VERSION,

  CONTRACT_VERSION,

  APP_ID,

  DEFAULT_LOCALE,

  DEFAULT_TIME_ZONE,

  isFirestoreTimestamp,

  toDate,

  isValidDate,

  dateToFirestoreTimestampLike,

  toISOString,

  formatDate,

  formatDateOnly,

  formatTimeOnly,

  formatDateTime,

  formatLongDate,

  formatShortDate,

  formatRelativeTime,

  isBefore,

  isAfter,

  isSameMoment,

  differenceMilliseconds,

  differenceSeconds,

  differenceMinutes,

  differenceHours,

  differenceDays,

  startOfDay,

  endOfDay,

  addMilliseconds,

  addSeconds,

  addMinutes,

  addHours,

  addDays,

  now,

  nowISOString,

  toUnixMilliseconds,

  toUnixSeconds,

  createDateRange,

  isWithinDateRange,
};

export default dateUtils;