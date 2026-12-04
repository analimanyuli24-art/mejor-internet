import type { AdvantageData } from "../../types/content.types";

// Guarda el ícono de Portabilidad Rápida en: src/assets/icons/icono-portabilidad.png (o .svg / .webp)
export const movilAdvantagesData: AdvantageData[] = [
  {
    id: "portabilidad-rapida",
    title: "Portabilidad Rápida",
    description:
      "Cámbiate conservando tu mismo número de forma rápida y sin complicaciones.",
    iconKey: "icono-portabilidad",
  },
  {
    id: "cobertura-5g",
    title: "Cobertura 5G",
    description: "Disfruta de mayor cobertura y máxima velocidad 5G",
    iconKey: "icono-2.2",
  },
  {
    id: "ahorro-garantizado",
    title: "Ahorro garantizado",
    description: "Promociones exclusivas para reducir tu factura de teléfono.",
    iconKey: "icono-2.4",
  },
];
