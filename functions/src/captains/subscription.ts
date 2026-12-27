export function isSubscriptionActive(c: FirebaseFirestore.DocumentData | undefined, service?: string, now = Date.now()): boolean {
  const s = c?.activeSubscription;
  if (!s || s.status !== "ACTIVE" || s.commissionWaived === false) return false;
  if (Number(s.expiresAtMs ?? 0) <= now) return false;
  if (Array.isArray(s.services) && s.services.length && service && !s.services.includes(service)) return false;
  return true;
}