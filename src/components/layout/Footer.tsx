import { Mail, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-graphite-light py-10 pb-6 sm:py-12 md:py-16 lg:pb-16">
      <div className="container-page">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-2xl font-black">
              <span className="text-accent">STENA</span>25
            </p>
            <p className="mt-3 max-w-sm text-sm text-white/60 leading-relaxed">
              Механизированная штукатурка стен в Находке и Приморском крае
            </p>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">
              Контакты
            </p>
            <a
              href={SITE.phoneHref}
              className="flex items-center gap-2 text-white/80 transition-colors hover:text-accent"
            >
              <Phone className="h-4 w-4 text-accent" aria-hidden />
              {SITE.phone}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-2 flex items-center gap-2 text-white/80 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4 text-accent" aria-hidden />
              {SITE.email}
            </a>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">
              Социальные сети
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-target inline-flex items-center rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-white/80 transition-colors active:bg-white/5 sm:hover:text-accent"
              >
                WhatsApp
              </a>
              <a
                href={SITE.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-target inline-flex items-center rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-white/80 transition-colors active:bg-white/5 sm:hover:text-accent"
              >
                Telegram
              </a>
              <a
                href={SITE.vk}
                target="_blank"
                rel="noopener noreferrer"
                className="touch-target inline-flex items-center rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-white/80 transition-colors active:bg-white/5 sm:hover:text-accent"
              >
                VK
              </a>
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © {new Date().getFullYear()} STENA25. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
