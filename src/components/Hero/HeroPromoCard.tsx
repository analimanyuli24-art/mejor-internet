import { Receipt } from 'lucide-react';
import type { HeroPromoCardData } from '../../types/content.types';

interface HeroPromoCardProps {
  promo: HeroPromoCardData;
  compact?: boolean;
}

function HeroPromoCard({ promo, compact = false }: HeroPromoCardProps) {
  const isMovil = promo.icon === 'movil';

  const glassFillClass =
    isMovil && !compact ? 'bg-white/[0.08]' : 'bg-white/[0.12]';

  const priceColorClass =
    isMovil && !compact
      ? 'text-white drop-shadow-[0_2px_6px_rgba(29,11,51,0.5)]'
      : 'text-dark';

  if (compact) {
    return (
      <div className="flex w-[clamp(90px,24vw,112px)] flex-col">
        {/* Pieza 1: Cabecera morada oscura separada (sin borde blanco) */}
        <div className="flex items-center justify-center gap-1 rounded-t-[10px] rounded-b-none bg-dark px-1.5 py-[4.5px] text-white shadow-[0_3px_8px_rgba(0,0,0,0.28)]">
          <Receipt
            className="h-2.5 w-2.5 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="text-[8.5px] font-semibold tracking-wide uppercase">
            {promo.label}
          </span>
        </div>

        {/* Pieza 2: Cuerpo vidrio esmerilado con borde fino translúcido (sin halo blanco grueso) */}
        <div
          className={`relative mt-[3px] overflow-hidden rounded-t-none rounded-b-[11px] border border-white/35 border-t-white/55 px-1 pt-1 pb-1.5 text-center backdrop-blur-[8px] shadow-[0_6px_16px_rgba(16,6,32,0.22)] ${glassFillClass}`}
        >
          <div
            className={`relative z-10 flex items-center justify-center gap-0.5 leading-none ${priceColorClass}`}
          >
            <span className="text-[clamp(18px,5.2vw,23px)] font-extrabold tracking-tight">
              {promo.priceInt}
            </span>
            <span className="flex flex-col items-start justify-center leading-none">
              <span className="text-[8.5px] font-extrabold">
                {promo.priceDec}
              </span>
              <span className="mt-[1px] text-[7px] font-bold">
                {promo.unit}
              </span>
            </span>
          </div>

          <p className="relative z-10 mx-auto mt-1 w-[92%] rounded-full bg-[#DFDFE3]/90 px-1 py-[1.5px] text-[5.2px] font-bold tracking-tight whitespace-nowrap uppercase text-purple sm:text-[6px]">
            {promo.highlight}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-[clamp(180px,15.2vw,255px)] flex-col">
      {/* Pieza 1: Cabecera morada oscura separada (sin borde blanco) */}
      <div className="flex items-center justify-center gap-[0.45vw] rounded-t-[clamp(14px,1.25vw,22px)] rounded-b-none bg-dark px-[1vw] py-[clamp(8px,0.7vw,13px)] text-white shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
        <Receipt
          className="h-[clamp(15px,1.35vw,22px)] w-[clamp(15px,1.35vw,22px)] shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span className="text-[clamp(13px,1.2vw,21px)] font-semibold tracking-wide uppercase">
          {promo.label}
        </span>
      </div>

      {/* Pieza 2: Cuerpo vidrio esmerilado con borde fino translúcido (sin halo blanco grueso) */}
      <div
        className={`relative mt-[clamp(4px,0.42vw,7px)] overflow-hidden rounded-t-none rounded-b-[clamp(16px,1.4vw,24px)] border border-white/35 border-t-white/55 px-[0.8vw] pt-[clamp(8px,0.75vw,14px)] pb-[clamp(9px,0.85vw,15px)] text-center backdrop-blur-[9px] shadow-[0_10px_24px_rgba(16,6,32,0.25)] ${glassFillClass}`}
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

        <p className="relative z-10 mx-auto mt-[clamp(6px,0.6vw,11px)] w-[88%] rounded-full bg-[#DFDFE3]/90 px-[0.65vw] py-[clamp(2px,0.2vw,3.5px)] text-[clamp(8px,0.72vw,12px)] font-bold tracking-wide whitespace-nowrap uppercase text-purple">
          {promo.highlight}
        </p>
      </div>
    </div>
  );
}

export default HeroPromoCard;
