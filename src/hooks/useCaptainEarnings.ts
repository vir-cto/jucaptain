import { useCallback, useEffect, useMemo, useState } from "react";

export interface CaptainEarningsSummary {
  captainId: string;

  totalEarningsPaise: number;
  availableBalancePaise?: number;
  pendingBalancePaise?: number;
  paidBalancePaise?: number;

  captainDeliveryEarningPaise?: number;
  captainPayoutPaise?: number;

  incentiveEarningsPaise?: number;
  bonusEarningsPaise?: number;

  totalTrips?: number;
  completedTrips?: number;

  periodStart?: string;
  periodEnd?: string;

  currency?: string;

  updatedAt?: unknown;
}

export interface CaptainEarningsLedgerEntry {
  ledgerEntryId: string;
  captainId: string;

  date: string;
  description: string;

  type?: string;
  status?: string;

  amountPaise: number;
  balancePaise?: number;

  referenceId?: string;
}

export interface CaptainEarningsData {
  summary: CaptainEarningsSummary | null;
  ledger: CaptainEarningsLedgerEntry[];
}

export interface UseCaptainEarningsOptions {
  captainId: string;
  enabled?: boolean;

  periodStart?: string;
  periodEnd?: string;

  initialData?: CaptainEarningsData;

  /**
   * Connect this callback to the actual backend/Firebase
   * earnings service used by the application.
   */
  fetchEarnings?: (
    captainId: string,
    periodStart?: string,
    periodEnd?: string
  ) => Promise<CaptainEarningsData>;
}

export interface UseCaptainEarningsResult {
  summary: CaptainEarningsSummary | null;
  ledger: CaptainEarningsLedgerEntry[];

  isLoading: boolean;
  error: string | null;

  hasEarnings: boolean;

  totalEarningsPaise: number;
  availableBalancePaise: number;
  pendingBalancePaise: number;

  refreshEarnings: () => Promise<void>;
  setEarningsData: (
    data: CaptainEarningsData
  ) => void;
  clearEarnings: () => void;
}

const emptyEarningsData: CaptainEarningsData = {
  summary: null,
  ledger: [],
};

const isValidPaiseAmount = (
  value: unknown
): value is number => {
  return (
    typeof value === "number" &&
    Number.isFinite(value)
  );
};

const normalizeSummary = (
  summary: CaptainEarningsSummary
): CaptainEarningsSummary => {
  return {
    ...summary,

    totalEarningsPaise:
      isValidPaiseAmount(
        summary.totalEarningsPaise
      )
        ? summary.totalEarningsPaise
        : 0,

    availableBalancePaise:
      isValidPaiseAmount(
        summary.availableBalancePaise
      )
        ? summary.availableBalancePaise
        : 0,

    pendingBalancePaise:
      isValidPaiseAmount(
        summary.pendingBalancePaise
      )
        ? summary.pendingBalancePaise
        : 0,

    paidBalancePaise:
      isValidPaiseAmount(
        summary.paidBalancePaise
      )
        ? summary.paidBalancePaise
        : 0,

    captainDeliveryEarningPaise:
      isValidPaiseAmount(
        summary.captainDeliveryEarningPaise
      )
        ? summary.captainDeliveryEarningPaise
        : 0,

    captainPayoutPaise:
      isValidPaiseAmount(
        summary.captainPayoutPaise
      )
        ? summary.captainPayoutPaise
        : 0,

    incentiveEarningsPaise:
      isValidPaiseAmount(
        summary.incentiveEarningsPaise
      )
        ? summary.incentiveEarningsPaise
        : 0,

    bonusEarningsPaise:
      isValidPaiseAmount(
        summary.bonusEarningsPaise
      )
        ? summary.bonusEarningsPaise
        : 0,
  };
};

const normalizeData = (
  data: CaptainEarningsData
): CaptainEarningsData => {
  return {
    summary: data.summary
      ? normalizeSummary(data.summary)
      : null,

    ledger: Array.isArray(data.ledger)
      ? data.ledger.filter(
          (entry) =>
            entry &&
            typeof entry.ledgerEntryId ===
              "string" &&
            typeof entry.captainId ===
              "string" &&
            typeof entry.date === "string" &&
            typeof entry.description ===
              "string" &&
            isValidPaiseAmount(
              entry.amountPaise
            )
        )
      : [],
  };
};

const useCaptainEarnings = (
  options: UseCaptainEarningsOptions
): UseCaptainEarningsResult => {
  const {
    captainId,
    enabled = true,
    periodStart,
    periodEnd,
    initialData = emptyEarningsData,
    fetchEarnings,
  } = options;

  const [earningsData, setEarningsDataState] =
    useState<CaptainEarningsData>(
      () => normalizeData(initialData)
    );

  const [isLoading, setIsLoading] =
    useState<boolean>(false);

  const [error, setError] =
    useState<string | null>(null);

  const setEarningsData = useCallback(
    (data: CaptainEarningsData) => {
      const normalizedData =
        normalizeData(data);

      setEarningsDataState(
        normalizedData
      );

      setError(null);
    },
    []
  );

  const clearEarnings = useCallback(() => {
    setEarningsDataState(
      emptyEarningsData
    );

    setError(null);
  }, []);

  const refreshEarnings =
    useCallback(async () => {
      if (!enabled) {
        return;
      }

      if (!captainId) {
        setError(
          "Captain ID is required to load earnings."
        );
        return;
      }

      if (!fetchEarnings) {
        /*
         * The MSD defines the financial variables and
         * ledger/settlement concepts, but does not define
         * a specific frontend function such as
         * getCaptainEarnings().
         *
         * Therefore this hook does not invent a Firebase
         * query or API endpoint.
         */
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const result =
          await fetchEarnings(
            captainId,
            periodStart,
            periodEnd
          );

        if (!result) {
          throw new Error(
            "No earnings data was returned."
          );
        }

        setEarningsData(
          result
        );
      } catch (fetchError) {
        const message =
          fetchError instanceof Error
            ? fetchError.message
            : "Unable to load Captain earnings.";

        setError(message);
      } finally {
        setIsLoading(false);
      }
    }, [
      captainId,
      enabled,
      fetchEarnings,
      periodEnd,
      periodStart,
      setEarningsData,
    ]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    if (!fetchEarnings) {
      return;
    }

    void refreshEarnings();
  }, [
    enabled,
    fetchEarnings,
    refreshEarnings,
  ]);

  const summary =
    earningsData.summary;

  const ledger =
    earningsData.ledger;

  const hasEarnings = useMemo(() => {
    return (
      summary !== null ||
      ledger.length > 0
    );
  }, [ledger.length, summary]);

  const totalEarningsPaise =
    useMemo(() => {
      if (!summary) {
        return 0;
      }

      return isValidPaiseAmount(
        summary.totalEarningsPaise
      )
        ? summary.totalEarningsPaise
        : 0;
    }, [summary]);

  const availableBalancePaise =
    useMemo(() => {
      if (!summary) {
        return 0;
      }

      return isValidPaiseAmount(
        summary.availableBalancePaise
      )
        ? summary.availableBalancePaise
        : 0;
    }, [summary]);

  const pendingBalancePaise =
    useMemo(() => {
      if (!summary) {
        return 0;
      }

      return isValidPaiseAmount(
        summary.pendingBalancePaise
      )
        ? summary.pendingBalancePaise
        : 0;
    }, [summary]);

  return {
    summary,
    ledger,

    isLoading,
    error,

    hasEarnings,

    totalEarningsPaise,
    availableBalancePaise,
    pendingBalancePaise,

    refreshEarnings,
    setEarningsData,
    clearEarnings,
  };
};

export default useCaptainEarnings;