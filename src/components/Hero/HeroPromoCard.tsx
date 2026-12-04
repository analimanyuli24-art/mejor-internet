import { Receipt } from 'lucide-react';
import type { HeroPromoCardData } from '../../types/content.types';

interface HeroPromoCardProps {
  promo: HeroPromoCardData;
  compact?: boolean;
}

function HeroPromoCard({ promo, compact = false }: HeroPromoCardProps) {
  const isMovil = promo.icon === 'movil';

  // En el Figma:
  // - Hogar (INTERNET): vidrio claro esmerilado con precio oscuro (#1D0B33) en desktop y mobile.
  // - Móvil (MÓVIL): en desktop sobre el fondo oscuro usa precio blanco; en mobile sobre el
  //   área clara usa precio oscuro (#1D0B33). En ambos casos, píldora inferior clara con texto morado.
  const glassBodyClass = isMovil
    ? compact
      ? 'bg-gradient-to-b from-white/50 via-white/35 to-white/25'
      : 'bg-gradient-to-b from-white/24 via-white/16 to-white/10'
    : 'bg-gradient-to-b from-white/52 via-white/38 to-white/28';

  const priceColorClass =
    isMovil && !compact
      ? 'text-white drop-shadow-[0_2px_6px_rgba(29,11,51,0.45)]'
      : 'text-dark';

  if (compact) {
    return (
      <div className="relative isolate w-[clamp(112px,31vw,152px)] overflow-hidden rounded-[13px] border border-white/55 shadow-[0_10px_24px_rgba(29,11,51,0.38),inset_0_1px_1px_rgba(255,255,255,0.55)]">
        {/* Cabecera morada oscura */}
        <div className="relative z-10 flex items-center justify-center gap-1 rounded-t-[12px] bg-dark px-2 py-1.5 text-white shadow-[0_3px_8px_rgba(0,0,0,0.28)]">
          <Receipt
            className="h-3.5 w-3.5 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="text-[10.5px] font-bold tracking-wide uppercase">
            {promo.label}
          </span>
        </div>

        {/* Cuerpo efecto vidrio esmerilado con esquinas inferiores redondeadas propias */}
        <div
          className={`relative overflow-hidden rounded-b-[12px] px-1.5 pt-1.5 pb-2 text-center backdrop-blur-[12px] ${glassBodyClass}`}
        >
          <div
            className={`relative z-10 flex items-center justify-center gap-0.5 leading-none ${priceColorClass}`}
          >
            <span className="text-[clamp(24px,6.8vw,32px)] font-extrabold tracking-tight">
              {promo.priceInt}
            </span>
            <span className="flex flex-col items-start justify-center leading-none">
              <span className="text-[10.5px] font-extrabold">
                {promo.priceDec}
              </span>
              <span className="mt-0.5 text-[8.5px] font-bold">
                {promo.unit}
              </span>
            </span>
          </div>

          <p className="relative z-10 mx-auto mt-1.5 w-[94%] rounded-full bg-[#E5E5E7]/90 px-1.5 py-[2.5px] text-[6.5px] font-bold tracking-tight whitespace-nowrap uppercase text-purple shadow-[0_1px_2px_rgba(0,0,0,0.12)]">
            {promo.highlight}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative isolate w-[clamp(180px,15.2vw,255px)] overflow-hidden rounded-[clamp(14px,1.25vw,22px)] border border-white/55 shadow-[0_16px_34px_rgba(29,11,51,0.42),inset_0_1px_1.5px_rgba(255,255,255,0.6)]">
      {/* Cabecera morada oscura */}
      <div className="relative z-10 flex items-center justify-center gap-[0.45vw] rounded-t-[calc(clamp(14px,1.25vw,22px)-1px)] bg-dark px-[1vw] py-[clamp(7px,0.65vw,12px)] text-white shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
        <Receipt
          className="h-[clamp(15px,1.35vw,22px)] w-[clamp(15px,1.35vw,22px)] shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span className="text-[clamp(13px,1.2vw,21px)] font-bold tracking-wide uppercase">
          {promo.label}
        </span>
      </div>

      {/* Cuerpo efecto vidrio esmerilado con esquinas inferiores redondeadas propias */}
      <div
        className={`relative overflow-hidden rounded-b-[calc(clamp(14px,1.25vw,22px)-1px)] px-[0.8vw] pt-[clamp(8px,0.75vw,14px)] pb-[clamp(9px,0.85vw,15px)] text-center backdrop-blur-[12px] ${glassBodyClass}`}
      >
        <div
          className={`relative z-10 flex items-center justify-center gap-[0.25vw] leading-none ${priceColorClass}`}
        >
          <span className="text-[clamp(36px,3.6vw,60px)] font-extrabold tracking-tight">
            {promo.priceInt}
          </span>
          <span className="flex flex-col items-start justify-center leading-none">
            <span className="text-[clamp(13px,1.3vw,22px)] font-extrabold">
              {promo.priceDec}
            </span>
            <span className="mt-[0.15vw] text-[clamp(11px,1.05vw,18px)] font-bold">
              {promo.unit}
            </span>
          </span>
        </div>

        <p className="relative z-10 mx-auto mt-[clamp(6px,0.6vw,11px)] w-[92%] rounded-full bg-[#E5E5E7]/90 px-[0.65vw] py-[clamp(2.5px,0.24vw,4.5px)] text-[clamp(8px,0.72vw,12px)] font-bold tracking-wide whitespace-nowrap uppercase text-purple shadow-[0_1px_3px_rgba(0,0,0,0.12)]">
          {promo.highlight}
        </p>
      </div>
    </div>
  );
}

export default HeroPromoCard;
