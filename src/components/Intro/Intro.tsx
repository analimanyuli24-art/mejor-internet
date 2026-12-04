import type { LandingConfig } from '../../landings/types';

interface IntroProps {
  intro: LandingConfig['intro'];
}

function Intro({ intro }: IntroProps) {
  return (
    <section className="mx-[2%] px-4 pt-6 text-center md:pt-[2.5vw]">
      <h2 className="whitespace-nowrap text-[clamp(10px,3.3vw,14px)] font-semibold leading-tight md:text-[2.6vw]">
        {intro.title}
      </h2>
      <p className="mx-auto mt-3 text-[11px] leading-snug md:mt-[1vw] md:text-[max(14px,1.5vw)] lg:text-[max(16px,1.2vw)]">
        {intro.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
    </section>
  );
}

export default Intro;