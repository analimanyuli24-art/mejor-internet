import type { LandingConfig } from '../../landings/types';
import HeroLeadForm from './HeroLeadForm';
import HeroPromoCard from './HeroPromoCard';

interface HeroProps {
  hero: LandingConfig['hero'];
}

function Hero({ hero }: HeroProps) {
  return (
    <div className="bg-white md:pb-[0.6vw]">
      <section className="relative isolate flex aspect-[1919/820] max-md:aspect-auto max-md:min-h-[265px] max-md:justify-start w-full flex-col justify-center overflow-hidden rounded-b-[24px] px-[4%] text-white shadow-[0_6px_10px_rgba(0,0,0,0.25)] md:rounded-b-[2.1vw] md:px-0 md:shadow-none">
        <img
          src={hero.image}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 -z-10 h-full w-full ${hero.imageClassName}`}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/35 via-black/10 to-transparent md:from-black/60 md:via-black/15 md:to-transparent" />

        <div className="flex items-start justify-between gap-[clamp(8px,2.5vw,24px)] max-md:pt-[78px] max-md:pb-4 md:grid md:flex-1 md:grid-cols-[minmax(0,1fr)_auto_auto] md:items-stretch md:gap-[1.7vw] md:px-[4.3%] md:py-[3%] lg:gap-[2vw]">
          {/* COLUMNA IZQUIERDA: título, subtítulo y pill */}
          <div className="min-w-0 flex-1 max-md:pt-6 md:flex-none md:self-start md:pt-[10vw] md:translate-x-[2%] lg:pt-[20%]">
            <h1 className="text-[clamp(24px,5.8vw,38px)] leading-[0.95] font-semibold drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)] md:text-[4.1vw] lg:text-[6.0vw] md:leading-[0.92]">
              {hero.title.map((line) => (
                <span key={line} className="block whitespace-nowrap">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-[clamp(4px,1.5vw,12px)] text-[clamp(9px,2.4vw,16px)] leading-snug drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] md:mt-[1.5vw] md:text-[1.55vw] md:drop-shadow-none">
              {hero.subtitleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <div className="mt-[clamp(6px,1.5vw,12px)] inline-flex items-center gap-[clamp(4px,1.2vw,10px)] rounded-full bg-dark px-[clamp(8px,2.4vw,20px)] py-[clamp(3px,1vw,8px)] text-[clamp(8px,2.2vw,16px)] font-semibold md:mt-[1.5vw] md:gap-[0.6vw] md:px-[1.2vw] md:py-[0.7vw] md:text-[1.1vw] lg:mt-[1.6vw] lg:gap-[0.7vw] lg:px-[1.4vw] lg:py-[0.75vw] lg:text-[1.2vw]">
              <span className="h-[clamp(5px,1.5vw,12px)] w-[clamp(5px,1.5vw,12px)] animate-[pulse-dot_1.5s_ease-in-out_infinite] rounded-full bg-green md:h-[0.7vw] md:w-[0.7vw] lg:h-[0.75vw] lg:w-[0.75vw]" />
              {hero.liveLabel}
            </div>
          </div>

          {/* TARJETA PROMOCIONAL EN CELULAR */}
          <div className="shrink-0 self-start md:hidden">
            <HeroPromoCard promo={hero.promoCard} compact />
          </div>

          {/* COLUMNA CENTRAL EN TABLET Y PC: tarjeta promocional del Figma */}
          <div className="relative hidden shrink-0 items-end justify-center md:flex md:self-end md:pb-[1.8vw] md:-translate-x-[6%]">
            <HeroPromoCard promo={hero.promoCard} />
          </div>

          {/* COLUMNA DERECHA EN TABLET Y PC: formulario */}
          <div className="relative hidden justify-center md:flex md:w-[23vw] md:top-[3.1vw] md:left-0 md:scale-100 md:self-center">
            <HeroLeadForm />
          </div>
        </div>
      </section>

      {/* FORMULARIO EN CELULAR: debajo de la imagen */}
      <div className="flex justify-center px-4 pt-6 md:hidden">
        <HeroLeadForm />
      </div>
    </div>
  );
}

export default Hero;