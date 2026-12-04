import heroFallbackImage from "../../assets/images/hero-image.png";
import { getImageSrc } from "../../utils/getIconSrc";
import type { HeroPromoCardData } from "../../types/content.types";

// Guarda la foto principal móvil del Figma en: src/assets/images/hero-movil.png (o .jpg / .webp)
const heroMovilImage = getImageSrc("hero-movil") ?? heroFallbackImage;

export const movilTickerMessages: string[] = [
  "⚡ Oferta Flash: ¡Llévate 220 GB a alta velocidad por solo S/ 34.95 al mes! Llama Ahora Gratis",
  "⚡ ¡Disfruta L1 MAX y Universal+ incluidos!",
];

export const movilHeroData: {
  image: string;
  imageClassName: string;
  title: string[];
  subtitleLines: string[];
  liveLabel: string;
  promoCard: HeroPromoCardData;
} = {
  image: heroMovilImage,
  imageClassName: "object-cover object-[66%_18%] md:object-[58%_20%]",
  title: ["Más Fibra,", "Más Móvil,", "Más Ahorro"],
  subtitleLines: [
    "Accede a tarifas preferenciales y",
    "planes exclusivos de telefonía móvil.",
  ],
  liveLabel: "ASESORES EN LÍNEA AHORA",
  promoCard: {
    icon: "movil",
    label: "MÓVIL",
    priceInt: "S/27",
    priceDec: ".90",
    unit: "mes",
    highlight: "125 GB DE ALTA VELOCIDAD",
  },
};

export const movilIntroData = {
  title: "TARIFAS SECRETAS PARA QUIEN DECIDE CAMBIAR.",
  lines: [
    "Deja de pagar de más por tu línea móvil.",
    "Accede a tarifas preferenciales y empieza a ahorrar hoy.",
  ],
};
