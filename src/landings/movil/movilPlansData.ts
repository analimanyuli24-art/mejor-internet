import type { PlanTab } from "../../types/content.types";

// PLANES MÓVILES: edita precios, gigas y beneficios de /planes-moviles aquí.
export const movilPlansTabs: PlanTab[] = [
  {
    id: "movil",
    label: "MÓVIL",
    plans: [
      {
        id: "movil-mas-barata",
        badge: "¡LA MÁS BARATA!",
        description: ["INTERNET ILIMITADO", "125 GB DE ALTA VELOCIDAD"],
        bullets: ["Llamadas y SMS ilimitados"],
        price: "S/27.90",
        iconKey: "icono-1",
      },
      {
        id: "movil-mas-completa",
        badge: "¡LA MÁS COMPLETA!",
        oldGb: "110 GB",
        description: [
          "INTERNET ILIMITADO",
          "220 GB A ALTA VELOCIDAD",
          "(BONO PROMOCIONAL)",
        ],
        bullets: ["Llamadas y SMS ilimitados", "Roaming internacional"],
        price: "S/34.95",
        iconKey: "liga1max-universal",
        logos: ["logo-liga"],
      },
      {
        id: "movil-mas-gb",
        badge: "¡MÁS GB!",
        oldGb: "155 GB",
        description: [
          "INTERNET ILIMITADO",
          "290 GB A ALTA VELOCIDAD",
          "(BONO PROMOCIONAL)",
        ],
        bullets: ["Llamadas y SMS ilimitados", "Roaming internacional"],
        price: "S/47.95",
        iconKey: "liga1max-universal",
        logos: ["logo-liga"],
      },
    ],
  },
];
