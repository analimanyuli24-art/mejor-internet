import axios from "axios";
import type { LeadData, LeadResult } from "../../types/lead.types";
import { sendLead } from "../../services/leadService";
import { getDisplayPhone, getPhoneLink } from "../../services/contactPhone";
import { MOVIL_CONTACT, MOVIL_QUEUE_ID } from "./movilConfig";

const IP_ENDPOINT = "https://api.ipify.org?format=json";
const LEAD_ENDPOINT = "https://crm.develz.com:4004/call-me";
const LAST_LEAD_KEY = "mi_last_lead_movil";
const DUPLICATE_COOLDOWN_MS = 60_000;

export const getMovilDisplayPhone = (): string =>
  MOVIL_CONTACT.display.trim() || getDisplayPhone();

export const getMovilPhoneLink = (): string => {
  const tel = MOVIL_CONTACT.tel.replace(/\D/g, "");
  return tel ? `tel:${tel}` : getPhoneLink();
};

async function getClientIp(): Promise<string> {
  try {
    const { data } = await axios.get<{ ip: string }>(IP_ENDPOINT);
    return data.ip ?? "";
  } catch {
    return "";
  }
}

function getMovilCompleteUrl(): string {
  return `${window.location.origin}/planes-moviles`;
}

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

/**
 * Envío de leads exclusivo para /planes-moviles (aislado de src/services/leadService.ts).
 * - Si MOVIL_QUEUE_ID está vacío, delega al servicio base de Hogar como respaldo seguro.
 * - Cuando se configure MOVIL_QUEUE_ID en movilConfig.ts, envía con esa cola y el mismo formato.
 */
export async function sendMovilLead(data: LeadData): Promise<LeadResult> {
  const queueId = MOVIL_QUEUE_ID.trim();
  if (!queueId) {
    return sendLead(data);
  }

  if (isRecentlySubmitted(data.phone)) {
    return {
      ok: false,
      message:
        "Ya enviaste una solicitud con este número. Intenta en unos momentos.",
    };
  }

  try {
    const ip = await getClientIp();

    await axios.post(
      LEAD_ENDPOINT,
      { queueId, number: data.phone, ipPublic: ip },
      { headers: { "X-URL-Complete": getMovilCompleteUrl() } },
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
