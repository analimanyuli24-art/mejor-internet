import axios from "axios";
import type { LeadData, LeadResult } from "../types/lead.types";
import { isCampaignN1, CAMPAIGN_N1 } from "./trafficSource";

const IP_ENDPOINT = "https://api.ipify.org?format=json";

const QUEUE_PRINCIPAL = "263"; // mejor-internet(callme)
const QUEUE_N1 = "264"; // mejor-internetN1(callme)

async function getClientIp(): Promise<string> {
  try {
    const { data } = await axios.get<{ ip: string }>(IP_ENDPOINT);
    return data.ip ?? "";
  } catch {
    return "";
  }
}

// URL canónica de cada landing, sin utm/gclid ni rutas internas
function getCompleteUrl(): string {
  const base = `${window.location.origin}/`;
  return isCampaignN1() ? `${base}?T-source=${CAMPAIGN_N1}` : base;
}
// El CRM espera la clave `ipPublic` (no `ip`); incluye validación anti-spam y cooldown de 60s por sesión.

const LAST_LEAD_KEY = "mi_last_lead";
const DUPLICATE_COOLDOWN_MS = 60_000;

function isRecentlySubmitted(phone: string): boolean {
  try {
    const raw = sessionStorage.getItem(LAST_LEAD_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { phone?: string; ts?: number };
    return (
      parsed.phone === phone &&
      typeof parsed.ts === "number" &&
      Date.now() - parsed.ts < DUPLICATE_COOLDOWN_MS
    );
  } catch {
    return false;
  }
}

function markSubmitted(phone: string): void {
  try {
    sessionStorage.setItem(
      LAST_LEAD_KEY,
      JSON.stringify({ phone, ts: Date.now() }),
    );
  } catch {
    // Almacenamiento bloqueado: se omite el cooldown.
  }
}

export async function sendLead(data: LeadData): Promise<LeadResult> {
  if (isRecentlySubmitted(data.phone)) {
    return {
      ok: false,
      message: "Ya enviaste una solicitud con este número. Intenta en unos momentos.",
    };
  }

  try {
    const ip = await getClientIp();
    const queueId = isCampaignN1() ? QUEUE_N1 : QUEUE_PRINCIPAL;

    await axios.post(
      "https://crm.develz.com:4004/call-me",
      { queueId, number: data.phone, ipPublic: ip },
      { headers: { "X-URL-Complete": getCompleteUrl() } },
    );

    markSubmitted(data.phone);
    return { ok: true };
  } catch (error) {
    const status = axios.isAxiosError(error)
      ? error.response?.status
      : undefined;
    return {
      ok: false,
      message: status
        ? `Error del servidor (${status})`
        : "No se pudo conectar. Intenta de nuevo.",
    };
  }
}

export function isValidPhone(phone: string): boolean {
  return /^9\d{8}$/.test(phone) && !/^(\d)\1{8}$/.test(phone);
}
