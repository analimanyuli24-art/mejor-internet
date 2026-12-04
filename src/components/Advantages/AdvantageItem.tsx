import type { AdvantageData } from '../../types/content.types';
import { getIconSrc } from '../../utils/getIconSrc';

interface AdvantageItemProps {
  advantage: AdvantageData;
}

function PortabilityFallbackIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[52px] w-[52px] text-black md:h-[clamp(56px,5.2vw,88px)] md:w-[clamp(56px,5.2vw,88px)] lg:h-[clamp(56px,4.5vw,72px)] lg:w-[clamp(56px,4.5vw,72px)]"
    >
      <rect x="14" y="10" width="26" height="44" rx="5" />
      <line x1="23" y1="46" x2="31" y2="46" />
      <path d="M40 24V12m0 0l-5 5m5-5l5 5" />
      <path d="M50 18v12m0 0l-5-5m5 5l5-5" />
    </svg>
  );
}

function AdvantageItem({ advantage }: AdvantageItemProps) {
  const iconSrc = getIconSrc(advantage.iconKey);

  return (
    <div className="flex flex-col items-center text-center transition duration-300 hover:-translate-y-1">
      {iconSrc ? (
        <img
          src={iconSrc}
          alt=""
          aria-hidden="true"
          className="h-[52px] w-[52px] object-contain md:h-[clamp(56px,5.2vw,88px)] md:w-[clamp(56px,5.2vw,88px)] lg:h-[clamp(56px,4.5vw,72px)] lg:w-[clamp(56px,4.5vw,72px)]"
        />
      ) : (
        advantage.iconKey === 'icono-portabilidad' && <PortabilityFallbackIcon />
      )}
      <h3 className="mt-2.5 flex items-center justify-center text-sm font-bold text-purple md:mt-4 md:min-h-[2.6em] md:text-[clamp(16px,2vw,30px)] lg:min-h-0 lg:text-[clamp(16px,1.6vw,24px)]">
        {advantage.title}
      </h3>
      <p className="mt-1 max-w-[240px] text-xs leading-snug md:mt-2 md:max-w-sm md:text-[clamp(12px,1.5vw,20px)] lg:max-w-xs lg:text-[clamp(12px,1.2vw,16px)]">
        {advantage.description}
      </p>
    </div>
  );
}

export default AdvantageItem;