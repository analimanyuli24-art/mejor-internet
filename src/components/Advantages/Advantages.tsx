import type { AdvantageData } from '../../types/content.types';
import AdvantageItem from './AdvantageItem';

interface AdvantagesProps {
  items: AdvantageData[];
}

function Advantages({ items }: AdvantagesProps) {
  return (
    <section className="mx-[2%] px-4 py-10 md:py-20">
      <h2 className="text-center text-[22px] font-bold text-purple md:text-[clamp(28px,4vw,44px)]">
        NUESTRAS VENTAJAS
      </h2>
      <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-y-8 md:mt-16 md:grid-cols-3 md:gap-x-10 md:gap-y-12">
        {items.map((advantage) => (
          <div key={advantage.id} className="flex justify-center">
            <AdvantageItem advantage={advantage} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Advantages;