"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const faqs = [
  {
    q: "Сколько стоит штукатурка стен в Находке?",
    a: "Стоимость зависит от площади, состояния основания и вида работ. Механизированная штукатурка стен — от 250 ₽/м². Точную цену рассчитаем после бесплатного замера на объекте.",
  },
  {
    q: "Сколько занимает штукатурка квартиры?",
    a: "Квартира 50–70 м² обычно занимает 3–5 рабочих дней с учётом подготовки и высыхания слоёв. Сроки фиксируем в договоре до начала работ.",
  },
  {
    q: "Работаете ли вы по Приморскому краю?",
    a: "Да, выполняем штукатурные работы в Находке, Врангеле, Партизанске, Фокино, Большом Камне и других населённых пунктах Приморского края.",
  },
  {
    q: "Какие материалы используете?",
    a: "Работаем с проверенными гипсовыми и цементными смесями Knauf, Volma, Ceresit. Материалы подбираем под условия объекта и согласовываем с заказчиком.",
  },
  {
    q: "Есть ли гарантия?",
    a: "Да, предоставляем гарантию на выполненные работы до 2 лет. Все условия прописываем в договоре.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <AnimatedSection className="section-py">
      <div className="container-page mx-auto max-w-3xl">
        <h2 className="heading-section text-center">
          Частые <span className="text-accent">вопросы</span>
        </h2>

        <div className="mt-8 space-y-2.5 sm:mt-10 sm:space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                className="rounded-xl border border-white/10 bg-graphite-card overflow-hidden"
              >
                <button
                  type="button"
                  className="touch-target flex w-full items-center justify-between gap-3 px-4 py-4 text-left text-sm font-semibold sm:gap-4 sm:px-5 sm:text-base"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  {faq.q}
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-accent transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-white/70 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
