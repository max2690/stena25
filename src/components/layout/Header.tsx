"use client";

import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_ITEMS, SITE } from "@/lib/constants";
import { reachGoal } from "@/lib/metrika";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const headerBg =
    scrolled || menuOpen
      ? "bg-graphite/98 backdrop-blur-md border-b border-white/10 shadow-lg"
      : "bg-graphite/80 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none lg:border-transparent lg:shadow-none";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 pt-safe transition-all duration-300 ${headerBg} ${
          scrolled || menuOpen ? "lg:bg-graphite/95" : ""
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-4 sm:py-3.5 md:px-6 lg:px-8 lg:py-4">
          <a
            href="#"
            className="shrink-0 text-lg font-black tracking-tight sm:text-xl md:text-2xl"
            aria-label="STENA25 — на главную"
          >
            <span className="text-accent">STENA</span>
            <span>25</span>
          </a>

          <a
            href={SITE.phoneHref}
            onClick={() => reachGoal("phone_click")}
            className="touch-target flex min-w-0 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-accent sm:text-sm lg:hidden"
            aria-label={`Позвонить ${SITE.phone}`}
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden />
            <span className="hidden min-[380px]:inline truncate">+7 (924) 234-25-25</span>
            <span className="min-[380px]:hidden">Звонок</span>
          </a>

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Основное меню"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/70 transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={SITE.phoneHref}
              onClick={() => reachGoal("phone_click")}
              className="flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-accent"
            >
              <Phone className="h-4 w-4 text-accent" aria-hidden />
              {SITE.phone}
            </a>
            <Button href="#contacts" variant="primary">
              Заказать звонок
            </Button>
          </div>

          <button
            type="button"
            className="touch-target -mr-1 flex items-center justify-center rounded-lg p-2 text-white lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col bg-graphite pt-[calc(3.5rem+env(safe-area-inset-top))] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Мобильное меню"
        >
          <nav
            className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-4"
            aria-label="Мобильное меню"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="touch-target flex items-center rounded-xl px-4 text-xl font-semibold text-white/90 active:bg-white/5"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="shrink-0 space-y-3 border-t border-white/10 p-4 pb-safe">
            <a
              href={SITE.phoneHref}
              onClick={() => {
                reachGoal("phone_click");
                setMenuOpen(false);
              }}
              className="touch-target flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-4 text-lg font-bold text-accent"
            >
              <Phone className="h-5 w-5" />
              {SITE.phone}
            </a>
            <Button
              href="#contacts"
              variant="primary"
              className="w-full !py-4 text-center text-base"
              onClick={() => setMenuOpen(false)}
            >
              Заказать звонок
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
