import type { LandingConfig } from "../types";
import {
  movilHeroData,
  movilIntroData,
  movilTickerMessages,
} from "./movilSiteData";
import { movilPlansTabs } from "./movilPlansData";
import { movilAdvantagesData } from "./movilAdvantagesData";
import { movilFaqData } from "./movilFaqData";
import {
  getMovilDisplayPhone,
  getMovilPhoneLink,
  sendMovilLead,
} from "./movilLeadService";

export const movilLandingConfig: LandingConfig = {
  variant: "movil",
  path: "/planes-moviles",
  pageTitle: "Planes Móviles | Mejor Internet Perú",
  tickerMessages: movilTickerMessages,
  hero: movilHeroData,
  intro: movilIntroData,
  plansTabs: movilPlansTabs,
  advantages: movilAdvantagesData,
  faq: movilFaqData,
  getDisplayPhone: getMovilDisplayPhone,
  getPhoneLink: getMovilPhoneLink,
  submitLead: sendMovilLead,
};
