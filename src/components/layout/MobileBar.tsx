"use client";

import { MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";
import { reachGoal } from "@/lib/metrika";

export function MobileBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-graphite/95 backdrop-blur-md pb-safe lg:hidden"
      role="navigation"
      aria-label="Быстрые действия"
    >
      <div className="grid grid-cols-3 gap-1 p-2">
        <a
          href={SITE.phoneHref}
          onClick={() => reachGoal("phone_click")}
          className="touch-target flex flex-col items-center justify-center gap-1 rounded-lg py-2 text-[11px] font-semibold text-white/90 active:bg-white/5"
        >
          <Phone className="h-5 w-5 text-accent" aria-hidden />
          Звонок
        </a>
        <a
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => reachGoal("whatsapp_click")}
          className="touch-target flex flex-col items-center justify-center gap-1 rounded-lg py-2 text-[11px] font-semibold text-white/90 active:bg-white/5"
        >
          <MessageCircle className="h-5 w-5 text-accent" aria-hidden />
          WhatsApp
        </a>
        <a
          href="#contacts"
          className="touch-target flex flex-col items-center justify-center gap-1 rounded-lg bg-accent py-2 text-[11px] font-bold text-graphite active:bg-accent-dark"
        >
          Расчёт
        </a>
      </div>
    </div>
  );
}
