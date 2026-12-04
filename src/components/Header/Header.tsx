import type { MouseEvent } from 'react';
import { Home, Smartphone } from 'lucide-react';
import logo from '../../assets/logos/logo-mejor-internet.png';
import { useLanding } from '../../context/useLanding';
import type { LandingVariant } from '../../landings/types';
import TopTicker from './TopTicker';

const NAV_ITEMS: {
  variant: LandingVariant;
  href: '/' | '/planes-moviles';
  line1: string;
  line2: string;
  fullLabel: string;
}[] = [
  {
    variant: 'hogar',
    href: '/',
    line1: 'Planes',
    line2: 'Hogar',
    fullLabel: 'Planes Hogar',
  },
  {
    variant: 'movil',
    href: '/planes-moviles',
    line1: 'Planes',
    line2: 'Móviles',
    fullLabel: 'Planes Móviles',
  },
];

function Header() {
  const { config, variant, navigate } = useLanding();
  const displayPhone = config.getDisplayPhone();
  const phoneLink = config.getPhoneLink();

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    target: LandingVariant,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(target);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-20 w-full text-white">
      <div className="max-md:rounded-t-[2px] border-b border-b-white/30 bg-white/80 backdrop-blur-md md:bg-white/75">
        <div className="mx-auto flex h-[46px] items-center justify-between gap-2 px-3 sm:px-4 md:h-[clamp(56px,4.4vw,96px)] md:max-w-none md:px-[4.3%]">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, 'hogar')}
            aria-label="Mejor Internet - Inicio"
            className="shrink-0"
          >
            <img
              src={logo}
              alt="Mejor Internet"
              className="h-6 w-[66px] object-contain sm:h-7 sm:w-[76px] md:h-[clamp(40px,3.3vw,72px)] md:w-[clamp(90px,7.5vw,160px)]"
            />
          </a>

          <div className="flex h-full items-center gap-3 md:gap-[clamp(18px,2.4vw,42px)]">
            <nav
              aria-label="Selector de planes"
              className="flex h-full items-stretch gap-3 sm:gap-4 md:gap-[clamp(14px,1.8vw,32px)]"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = variant === item.variant;
                const Icon = item.variant === 'hogar' ? Home : Smartphone;

                return (
                  <a
                    key={item.variant}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.variant)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative flex items-center gap-1.5 border-b-[2.5px] px-1 text-left transition-colors duration-200 md:gap-[0.45vw] md:border-b-[3px] md:px-1.5 ${
                      isActive
                        ? 'border-purple font-bold text-purple'
                        : 'border-transparent font-medium text-[#1D0B33] hover:text-purple'
                    }`}
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 sm:h-[18px] sm:w-[18px] md:h-[clamp(18px,1.5vw,26px)] md:w-[clamp(18px,1.5vw,26px)]"
                      strokeWidth={isActive ? 2.2 : 1.8}
                      aria-hidden="true"
                    />
                    <span className="flex flex-col text-[10px] leading-[1.08] sm:text-[11px] md:text-[clamp(11px,0.95vw,16px)] lg:flex-row lg:gap-1 lg:whitespace-nowrap">
                      <span>{item.line1}</span>
                      <span>{item.line2}</span>
                    </span>
                  </a>
                );
              })}
            </nav>

            <a
              href={phoneLink}
              aria-label={`Llamar al ${displayPhone}`}
              className="hidden items-center gap-2 text-[#1D0B33] transition-opacity hover:opacity-80 md:flex"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5 shrink-0 md:h-[clamp(20px,1.9vw,32px)] md:w-[clamp(20px,1.9vw,32px)]"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>

              <span className="flex flex-col leading-tight">
                <span className="text-[clamp(10px,0.9vw,15px)] font-semibold">
                  Llámanos:
                </span>
                <span className="whitespace-nowrap text-[clamp(14px,1.5vw,26px)] font-bold">
                  {displayPhone}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
      <TopTicker messages={config.tickerMessages} />
    </header>
  );
}

export default Header;