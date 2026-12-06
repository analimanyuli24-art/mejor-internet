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
  imageClassName:
    "object-cover max-md:top-[68px] max-md:h-[calc(100%-68px)] max-md:object-[80%_50%] max-md:scale-[1.38] max-md:origin-[72%_90%] md:object-center md:scale-[1.22] md:origin-[100%_67%]",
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
