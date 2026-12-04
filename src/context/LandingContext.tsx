import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { hogarLandingConfig } from "../landings/hogar";
import { movilLandingConfig } from "../landings/movil";
import type { LandingVariant } from "../landings/types";
import { LandingContext } from "./useLanding";

const MOVIL_PATH = "/planes-moviles";

function resolveVariantFromPath(pathname: string): LandingVariant {
  const normalized = pathname.replace(/\/+$/, "").toLowerCase();
  return normalized === MOVIL_PATH ? "movil" : "hogar";
}

export function LandingProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<LandingVariant>(() =>
    resolveVariantFromPath(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      setVariant(resolveVariantFromPath(window.location.pathname));
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const config = variant === "movil" ? movilLandingConfig : hogarLandingConfig;

  useEffect(() => {
    document.title = config.pageTitle;
  }, [config.pageTitle]);

  const navigate = useCallback((target: LandingVariant) => {
    const targetPath = target === "movil" ? MOVIL_PATH : "/";
    const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
    const search = window.location.search;

    if (currentPath !== targetPath) {
      window.history.pushState(null, "", `${targetPath}${search}`);
      setVariant(target);
    }

    window.scrollTo(0, 0);
  }, []);

  const value = useMemo(
    () => ({ config, variant, navigate }),
    [config, variant, navigate],
  );

  return (
    <LandingContext.Provider value={value}>{children}</LandingContext.Provider>
  );
}
