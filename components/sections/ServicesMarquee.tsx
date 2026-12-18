"use client";

import Link from "next/link";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { services } from "@/content/services";
import { Icon } from "@/components/ui/icons";
import { useInViewPause } from "@/hooks/useInViewPause";
import { cn } from "@/lib/utils";

const items = [
  { label: "Gestão de tráfego pago", icon: "traffic", slug: "gestao-de-trafego-pago" },
  { label: "Desenvolvimento de sites", icon: "website", slug: "desenvolvimento-de-sites" },
  { label: "Landing pages", icon: "landing", slug: "landing-pages" },
  { label: "Sistemas personalizados", icon: "system", slug: "desenvolvimento-de-sistemas" },
  { label: "Desenvolvimento de aplicativos", icon: "app", slug: "desenvolvimento-de-aplicativos" },
  { label: "Automação com inteligência artificial", icon: "ai", slug: "automacao-com-inteligencia-artificial" },
  { label: "CRM", icon: "crm", slug: "crm-e-inteligencia-comercial" },
  { label: "Estratégia de marketing", icon: "strategy", slug: "estrategia-de-marketing" },
  { label: "Funil de vendas", icon: "funnel", slug: "funil-de-vendas" },
  { label: "Identidade visual", icon: "instagram", slug: "identidade-visual-para-instagram" },
  { label: "Produção audiovisual", icon: "video", slug: "producao-audiovisual" },
];

/** Faixa infinita de capacidades. Pausa no hover, no foco do teclado, fora da tela e pelo botão. */
export function ServicesMarquee({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [paused, setPaused] = useState(false);
  const { ref, inView } = useInViewPause<HTMLDivElement>();
  const dark = tone === "dark";
  void services;

  const Row = ({ hidden }: { hidden?: boolean }) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((it) => (
        <li key={it.label} className="flex items-center">
          <Link
            href={`/solucoes/${it.slug}`}
            tabIndex={hidden ? -1 : undefined}
            className={cn(
              "group flex items-center gap-3 whitespace-nowrap rounded-full px-5 py-2 font-display text-[15px] font-semibold transition-colors sm:text-[17px]",
              dark ? "text-white/70 hover:text-white" : "text-navy/75 hover:text-navy",
            )}
          >
            <span
              className={cn(
                "grid h-9 w-9 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110",
                dark ? "bg-white/[0.06] text-cyan ring-1 ring-white/10" : "bg-white text-electric shadow-sm ring-1 ring-navy/[0.06]",
              )}
            >
              <Icon name={it.icon} className="h-[18px] w-[18px]" />
            </span>
            {it.label}
          </Link>
          <span aria-hidden="true" className={cn("mx-3 h-1.5 w-1.5 rotate-45 rounded-[2px]", dark ? "bg-white/20" : "bg-gradient-to-br from-cyan to-violet opacity-60")} />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={ref}
      className={cn("marquee relative py-7 sm:py-9", dark ? "bg-ink" : "border-y border-line bg-white", !inView && "is-paused")}
      data-paused={paused}
    >
      <h2 className="sr-only">Soluções da Zenfy</h2>
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track flex w-max" style={{ ["--marquee-duration" as string]: "60s" }}>
          <Row />
          <Row hidden />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Retomar movimento da faixa de soluções" : "Pausar movimento da faixa de soluções"}
        className={cn(
          "absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full transition sm:right-5",
          dark ? "bg-white/10 text-white/70 hover:text-white" : "bg-white text-navy/50 shadow-sm ring-1 ring-navy/10 hover:text-navy",
        )}
      >
        {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}
