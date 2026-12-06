import heroImage from "../../assets/images/hero-image.png";
import type { HeroPromoCardData } from "../../types/content.types";

export const hogarTickerMessages: string[] = [
  "Incrementa tu velocidad hasta 1000 Mbps + Canales Premium de REGALO. Llama Ahora Gratis",
  "⚡ Oferta Flash: Incrementa tu velocidad hasta 1000 Mbps",
];

export const hogarHeroData: {
  image: string;
  imageClassName: string;
  title: string[];
  subtitleLines: string[];
  liveLabel: string;
  promoCard: HeroPromoCardData;
} = {
  image: heroImage,
  imageClassName:
    "object-cover max-md:top-[68px] max-md:h-[calc(100%-68px)] max-md:object-[36%_50%] max-md:scale-[1.44] max-md:origin-[42%_74%] md:object-[center_40%]",
  title: ["Más Fibra,", "Más Móvil,", "Más Ahorro"],
  subtitleLines: [
    "Accede a tarifas exclusivas de internet",
    "de alta velocidad para tu hogar.",
  ],
  liveLabel: "ASESORES EN LÍNEA AHORA",
  promoCard: {
    icon: "home",
    label: "INTERNET",
    priceInt: "S/54",
    priceDec: ".90",
    unit: "mes",
    highlight: "300 MBPS DE VELOCIDAD",
  },
};

export const hogarIntroData = {
  title: "TARIFAS SECRETAS PARA QUIEN DECIDE CAMBIAR.",
  lines: [
    "Deja de pagar de más por tu internet de casa.",
    "Accede a tarifas preferenciales y empieza a ahorrar hoy.",
  ],
};
