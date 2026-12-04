import { createContext, useContext } from "react";
import type { LandingConfig, LandingVariant } from "../landings/types";

export interface LandingContextValue {
  config: LandingConfig;
  variant: LandingVariant;
  navigate: (target: LandingVariant) => void;
}

export const LandingContext = createContext<LandingContextValue | null>(null);

export function useLanding() {
  const context = useContext(LandingContext);
  if (!context) {
    throw new Error("useLanding debe usarse dentro de LandingProvider");
  }
  return context;
}
