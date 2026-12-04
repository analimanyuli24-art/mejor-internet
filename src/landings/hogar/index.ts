import { sendLead } from "../../services/leadService";
import { getDisplayPhone, getPhoneLink } from "../../services/contactPhone";
import type { LandingConfig } from "../types";
import {
  hogarHeroData,
  hogarIntroData,
  hogarTickerMessages,
} from "./hogarSiteData";
import { hogarPlansTabs } from "./hogarPlansData";
import { hogarAdvantagesData } from "./hogarAdvantagesData";
import { hogarFaqData } from "./hogarFaqData";

export const hogarLandingConfig: LandingConfig = {
  variant: "hogar",
  path: "/",
  pageTitle: "Mejor Internet Perú",
  tickerMessages: hogarTickerMessages,
  hero: hogarHeroData,
  intro: hogarIntroData,
  plansTabs: hogarPlansTabs,
  advantages: hogarAdvantagesData,
  faq: hogarFaqData,
  getDisplayPhone,
  getPhoneLink,
  submitLead: sendLead,
};
