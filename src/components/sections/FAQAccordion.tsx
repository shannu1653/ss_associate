"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export interface FAQItemData {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItemData[];
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  theme?: "light" | "dark";
}

export function FAQAccordion({
  items,
  title = "Frequently Asked Questions",
  subtitle = "Find direct answers to common questions regarding our loan facilitation services, eligibility checks, and office consultations.",
  eyebrow = "Common Queries",
  theme = "light",
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const isDark = theme === "dark";

  return (
    <section className={`py-14 sm:py-20 lg:py-28 ${isDark ? "bg-navy text-white" : "bg-white"}`} id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          theme={theme}
        />

        <div className="mt-10 sm:mt-12 space-y-3">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-btn-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={index}
                className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                  isDark
                    ? isOpen
                      ? "border-gold/60 bg-navy-secondary shadow-md"
                      : "border-navy-light/40 bg-navy-secondary/60 hover:border-gold/30"
                    : isOpen
                      ? "border-gold/60 bg-ivory shadow-sm"
                      : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleIndex(index)}
                    className="w-full min-h-[48px] flex items-center justify-between gap-3 p-4 xs:p-5 sm:p-6 text-left transition-colors"
                  >
                    <span
                      className={`font-playfair text-sm xs:text-base sm:text-lg font-bold leading-snug transition-colors ${
                        isOpen
                          ? isDark
                            ? "text-gold"
                            : "text-navy"
                          : isDark
                            ? "text-white hover:text-gold"
                            : "text-navy hover:text-gold-dark"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center shrink-0 border transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 bg-gold text-navy border-gold"
                          : isDark
                            ? "border-navy-light/60 text-ivory/70"
                            : "border-slate-300 text-muted"
                      }`}
                    >
                      <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className={`px-4 pb-4 xs:px-5 xs:pb-5 sm:px-6 sm:pb-6 pt-0 ${!isOpen ? "hidden" : "block"}`}
                >
                  <p
                    className={`text-xs xs:text-sm leading-relaxed border-t pt-3 sm:pt-4 ${
                      isDark
                        ? "text-ivory/80 border-navy-light/40"
                        : "text-muted border-slate-200/60"
                    }`}
                  >
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
