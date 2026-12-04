import { useState } from 'react';
import type { FAQItem as FAQItemData } from '../../types/content.types';
import FAQItem from './FAQItem';

interface FAQProps {
  items: FAQItemData[];
}

function FAQ({ items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-lavender px-[4.3%] pb-24 pt-8 md:pb-40 md:pt-12">
      <h2 className="text-center text-[clamp(18px,3vw,42px)] font-semibold leading-tight">
        RESOLVEMOS TUS DUDAS
      </h2>
      <div className="mx-auto mt-6 max-w-3xl md:mt-8 md:max-w-4xl lg:max-w-5xl">
        {items.map((item, index) => (
          <FAQItem
            key={item.question}
            item={item}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </section>
  );
}

export default FAQ;