// src/lib/resolveCaptainId.ts
import { auth } from "@/lib/firebase";

export function resolveCaptainId(): string | null {
  return auth.currentUser?.uid ?? null;
}

export function subscribeCaptainId(
  onChange: (captainId: string | null) => void,
): () => void {
  const emit = () => onChange(resolveCaptainId());
  emit();
  return auth.onAuthStateChanged(emit);
}