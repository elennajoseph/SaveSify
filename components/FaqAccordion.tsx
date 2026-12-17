'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqEntry } from '@/lib/content';

export function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="surface-card divide-y divide-neutral-200 rounded-2xl dark:divide-neutral-800">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div key={item.question} className="px-5 py-4 sm:px-6">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-[44px] w-full items-center justify-between gap-4 text-start text-base font-semibold text-neutral-950 transition-colors hover:text-[#e1306c] dark:text-white dark:hover:text-[#ff5c93]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#e1306c]' : 'text-neutral-500'
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pt-2 pb-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
