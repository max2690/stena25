"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { CircleCheck, Loader2, Send } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { reachGoal } from "@/lib/metrika";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          area: data.get("area"),
          comment: data.get("comment"),
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Ошибка отправки");
      }

      reachGoal("send_form");
      setState("success");
      form.reset();
    } catch (err) {
      setState("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Не удалось отправить заявку"
      );
    }
  }

  return (
    <AnimatedSection id="contacts" className="section-py bg-graphite-light">
      <div className="container-page mx-auto max-w-xl">
        <h2 className="heading-section text-center text-balance">
          Рассчитаем стоимость вашего объекта за{" "}
          <span className="text-accent">15 минут</span>
        </h2>

        <AnimatePresence mode="wait">
          {state === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-10 flex flex-col items-center rounded-2xl border border-accent/30 bg-accent/5 px-6 py-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
              >
                <CircleCheck className="h-16 w-16 text-accent" strokeWidth={1.5} />
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="mt-6 text-lg font-bold text-white sm:text-xl"
              >
                Заявка отправлена
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-2 text-sm text-white/70 sm:text-base"
              >
                Мы свяжемся с вами в ближайшее время.
              </motion.p>
              <button
                type="button"
                onClick={() => setState("idle")}
                className="btn-neon mt-8 rounded-xl bg-accent px-6 py-3 text-sm font-bold text-graphite"
              >
                Отправить ещё одну заявку
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="mt-8 space-y-3 sm:mt-10 sm:space-y-4"
              data-metrika-form="lead"
            >
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Имя"
                aria-label="Имя"
                className="input-mobile"
                disabled={state === "loading"}
              />
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="Телефон"
                aria-label="Телефон"
                className="input-mobile"
                disabled={state === "loading"}
              />
              <input
                id="area"
                name="area"
                type="text"
                inputMode="decimal"
                placeholder="Площадь объекта, м²"
                aria-label="Площадь объекта"
                className="input-mobile"
                disabled={state === "loading"}
              />
              <textarea
                id="comment"
                name="comment"
                rows={4}
                placeholder="Комментарий"
                aria-label="Комментарий"
                className="input-mobile resize-none"
                disabled={state === "loading"}
              />

              <button
                type="submit"
                disabled={state === "loading"}
                className="btn-neon touch-target flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-4 text-base font-bold text-graphite disabled:opacity-60 sm:rounded-lg"
              >
                {state === "loading" ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
                Получить расчёт
              </button>

              {state === "error" && (
                <p className="text-center text-sm text-red-400">{errorMessage}</p>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </AnimatedSection>
  );
}
