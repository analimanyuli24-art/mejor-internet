import type {
  AdvantageData,
  FAQItem,
  HeroPromoCardData,
  PlanTab,
} from "../types/content.types";
import type { LeadData, LeadResult } from "../types/lead.types";

export type LandingVariant = "hogar" | "movil";

export interface LandingConfig {
  variant: LandingVariant;
  path: "/" | "/planes-moviles";
  pageTitle: string;
  tickerMessages: string[];
  hero: {
    image: string;
    imageClassName: string;
    title: string[];
    subtitleLines: string[];
    liveLabel: string;
    promoCard: HeroPromoCardData;
  };
  intro: {
    title: string;
    lines: string[];
  };
  plansTabs: PlanTab[];
  advantages: AdvantageData[];
  faq: FAQItem[];
  getDisplayPhone: () => string;
  getPhoneLink: () => string;
  submitLead: (data: LeadData) => Promise<LeadResult>;
}
