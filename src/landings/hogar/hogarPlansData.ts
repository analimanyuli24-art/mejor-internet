import type { PlanTab } from "../../types/content.types";

// PLANES HOGAR: edita precios, velocidades y beneficios de Hogar aquí.
export const hogarPlansTabs: PlanTab[] = [
  {
    id: "internet",
    label: "INTERNET",
    plans: [
      {
        id: "internet-mejor-precio",
        badge: "¡MEJOR PRECIO!",
        description: ["300 MBPS DE VELOCIDAD"],
        price: "S/59.90",
        iconKey: "icono-2",
      },
      {
        id: "internet-mas-velocidad",
        badge: "¡MÁS VELOCIDAD!",
        oldGb: "600 MBPS  ",
        description: ["1000 MBPS A ALTA VELOCIDAD", "(BONO PROMOCIONAL)"],
        price: "S/69.00",
        iconKey: "icono-2",
      },
      {
        id: "internet-maxima-velocidad",
        badge: "¡MÁXIMA VELOCIDAD!",
        oldGb: "850 MBPS   ",
        description: ["1000 MBPS A ALTA VELOCIDAD", "(BONO PROMOCIONAL)"],
        bullets: ["MESH - WIFI 360°"],
        price: "S/99.00",
        iconKey: "logo-internet",
        logos: ["logo-liga", "logo-internet"],
      },
    ],
  },
  {
    id: "internet-tv",
    label: "INTERNET+TV",
    plans: [
      {
        id: "tv-precio-top",
        badge: "¡PRECIO TOP!",
        description: ["600 MBPS DE VELOCIDAD."],
        bullets: ["2 puntos de TV Digital", "100 canales incluidos"],
        price: "S/79.90",
        iconKey: "icono-3",
      },
      {
        id: "tv-todo-en-uno",
        badge: "¡TODO EN UNO!",
        oldGb: "200 MBPS  ",
        description: ["400 MBPS A ALTA VELOCIDAD", "(BONO PROMOCIONAL)"],
        bullets: ["105 canales HD", "1 deco incluido"],
        price: "S/94.00",
        iconKey: "liga1max-universal-channels",
        logos: ["logo-liga"],
        channels: ["logo-disney", "logo-espa", "logo-sony", "logo-warner"],
        compact: true,
      },
      {
        id: "tv-mas-potencia",
        badge: "¡MÁS POTENCIA!",
        oldGb: "800 MBPS   ",
        description: ["1000 MBPS A ALTA VELOCIDAD", "(BONO PROMOCIONAL)"],
        bullets: ["105 canales HD", "2 decos incluidos", "MESH- WIFI 360°"],
        price: "S/130.00",
        iconKey: "liga1max-universal-mesh",
        logos: ["logo-liga"],
        channels: ["logo-disney", "logo-espa", "logo-sony", "logo-warner"],
        devices: ["logo-internet"],
        compact: true,
      },
    ],
  },
];
