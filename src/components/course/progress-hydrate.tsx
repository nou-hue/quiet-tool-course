import { useEffect } from "react";
import { useProgressStore } from "@/lib/progress-store";

/** Client-only rehydrate for zustand persist (SSR-safe). */
export function ProgressHydrate() {
  useEffect(() => {
    void useProgressStore.persist.rehydrate();
  }, []);
  return null;
}
