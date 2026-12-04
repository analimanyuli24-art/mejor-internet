// Tipos de contenido de la página (datos en src/landings/).

export type PlanCategory = 'internet' | 'internet-tv' | 'movil';

export interface PlanCardData {
  id: string;
  badge: string;             // ej. "¡LA MÁS BARATA!"
  description: string[];     // líneas de texto del plan
  bullets?: string[];        // lista con viñeta (llamadas, roaming, etc.)
  oldGb?: string;            // GB/MBPS tachado (bono promocional)
  price: string;             // ej. "S/27.90"
  iconKey: string;
  logos?: string[];
  channels?: string[];
  devices?: string[];        // clave del ícono/imagen en assets
  compact?: boolean;
}

export interface PlanTab {
  id: PlanCategory;
  label: string;
  plans: PlanCardData[];
}

export interface HeroPromoCardData {
  icon: 'home' | 'movil';
  label: string;             // ej. "INTERNET" o "MÓVIL"
  priceInt: string;          // ej. "S/59" o "S/27"
  priceDec: string;          // ej. ".90"
  unit: string;              // ej. "mes"
  highlight: string;         // ej. "300 MBPS DE VELOCIDAD"
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface AdvantageData {
  id: string;
  title: string;
  description: string;
  iconKey: string;
}
