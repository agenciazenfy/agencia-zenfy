"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Aurora } from "@/components/effects/Aurora";
import { useInViewPause } from "@/hooks/useInViewPause";
import { cn } from "@/lib/utils";
import { AiFlowDemo, AppDemo, CampaignsDemo, CrmDemo, DashboardDemo, FunnelDemo, InstagramDemo, WebsiteDemo } from "@/components/illustrations/Demos";

const slides = [
  { kicker: "Tráfego pago", title: "Campanhas sob controle", text: "Planejamento, criação e otimização de campanhas conectadas aos objetivos comerciais.", href: "/solucoes/gestao-de-trafego-pago", Demo: CampaignsDemo },
  { kicker: "CRM", title: "Pipeline comercial organizado", text: "Cada contato registrado e cada negociação acompanhada até o fechamento.", href: "/solucoes/crm-e-inteligencia-comercial", Demo: CrmDemo },
  { kicker: "Inteligência artificial", title: "Fluxos de automação inteligentes", text: "Atendimentos e processos que respondem com agilidade e direcionam cada demanda.", href: "/solucoes/automacao-com-inteligencia-artificial", Demo: AiFlowDemo },
  { kicker: "Sites", title: "Presença digital profissional", text: "Sites responsivos e estratégicos, do desktop ao celular.", href: "/solucoes/desenvolvimento-de-sites", Demo: WebsiteDemo },
  { kicker: "Aplicativos", title: "Experiências mobile", text: "Aplicativos que resolvem necessidades específicas de clientes e equipes.", href: "/solucoes/desenvolvimento-de-aplicativos", Demo: AppDemo },
  { kicker: "Sistemas", title: "Painéis de gestão sob medida", text: "Sistemas personalizados que centralizam informações e processos.", href: "/solucoes/desenvolvimento-de-sistemas", Demo: DashboardDemo },
  { kicker: "Funil de vendas", title: "Jornada comercial estruturada", text: "Do primeiro contato ao fechamento e ao relacionamento posterior.", href: "/solucoes/funil-de-vendas", Demo: FunnelDemo },
  { kicker: "Identidade visual", title: "Instagram com padrão profissional", text: "Uma presença consistente e alinhada ao posicionamento da marca.", href: "/solucoes/identidade-visual-para-instagram", Demo: InstagramDemo },
];

const AUTOPLAY_MS = 4200;

export function SolutionsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { ref: sectionRef, inView } = useInViewPause<HTMLElement>("0px");
  const [active, setActive] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const [reduced, setReduced] = useState(false);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const resumeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  /** Profundidade: escala/opacidade conforme a distância do card ao centro. */
  const updateDepth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const c = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(c - center);
      const n = Math.min(1, dist / (track.clientWidth * 0.75));
      el.style.setProperty("--d", n.toFixed(3));
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateDepth);
    };
    updateDepth();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [updateDepth]);

  const goTo = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const n = slides.length;
    const idx = ((i % n) + n) % n;
    const el = track.children[idx] as HTMLElement | undefined;
    if (!el) return;
    track.scrollTo({ left: el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, []);

  // Reprodução automática suave (pausa durante interação, fora da tela ou com movimento reduzido)
  useEffect(() => {
    if (!inView || interacting || reduced) return;
    const t = window.setInterval(() => goTo(active + 1), AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [inView, interacting, reduced, active, goTo]);

  const pauseThenResume = () => {
    setInteracting(true);
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setInteracting(false), 6000);
  };

  // Arrastar com o mouse (o toque usa a rolagem nativa)
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !trackRef.current) return;
    drag.current = { x: e.clientX, left: trackRef.current.scrollLeft, moved: false };
    trackRef.current.style.scrollSnapType = "none";
    trackRef.current.style.scrollBehavior = "auto";
    setInteracting(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current || !trackRef.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    trackRef.current.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    const track = trackRef.current;
    if (!drag.current || !track) return;
    const moved = drag.current.moved;
    drag.current = null;
    track.style.scrollSnapType = "";
    track.style.scrollBehavior = "";
    if (moved) goTo(active);
    pauseThenResume();
  };

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32"
      aria-roledescription="carrossel"
      aria-label="Demonstrações das soluções Zenfy"
    >
      <Aurora />
      <div className="container-x relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          tone="dark"
          eyebrow="Soluções em ação"
          title="Tecnologia e estratégia ganhando forma."
          highlight={["forma"]}
          subtitle="Representações ilustrativas de como cada solução funciona na prática. Não retratam projetos de clientes."
        />
        <Reveal kind="fade" className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              goTo(active - 1);
              pauseThenResume();
            }}
            aria-label="Solução anterior"
            className="grid h-12 w-12 place-items-center rounded-full bg-white/[0.06] ring-1 ring-white/10 transition hover:bg-white/[0.12]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => {
              goTo(active + 1);
              pauseThenResume();
            }}
            aria-label="Próxima solução"
            className="grid h-12 w-12 place-items-center rounded-full bg-white/[0.06] ring-1 ring-white/10 transition hover:bg-white/[0.12]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </Reveal>
      </div>

      <div
        ref={trackRef}
        className={cn(
          "no-scrollbar relative mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-[max(20px,calc((100vw-1240px)/2+40px))] pb-6 pt-2 sm:gap-6",
          "cursor-grab active:cursor-grabbing",
          !inView && "is-paused",
        )}
        style={{ scrollPaddingInline: "max(20px, calc((100vw - 1240px) / 2 + 40px))" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onTouchStart={pauseThenResume}
        onFocus={pauseThenResume}
        onMouseEnter={() => setInteracting(true)}
        onMouseLeave={() => !drag.current && setInteracting(false)}
      >
        {slides.map(({ Demo, ...s }, i) => (
          <article
            key={s.title}
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${slides.length}: ${s.title}`}
            className="w-[82vw] max-w-[360px] shrink-0 snap-center transition-[transform,opacity] duration-300 ease-out sm:w-[340px]"
            style={{ transform: "scale(calc(1 - var(--d, 0) * 0.08))", opacity: "calc(1 - var(--d, 0) * 0.45)" }}
          >
            <div className="gradient-border group relative h-full overflow-hidden rounded-[1.5rem] bg-[linear-gradient(170deg,#141a3d,#0b0f26)]">
              <div className="relative h-[240px] overflow-hidden bg-[radial-gradient(120%_100%_at_50%_0%,rgb(20_84_237/0.25),transparent_60%)]" aria-hidden="true">
                <div className="grid-overlay absolute inset-0 opacity-60" />
                <div className="relative h-full">
                  <Demo />
                </div>
              </div>
              <div className="relative p-6">
                <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan">{s.kicker}</p>
                <h3 className="mt-2 text-[20px] font-bold leading-snug">{s.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-white/60">{s.text}</p>
                <Link
                  href={s.href}
                  draggable={false}
                  onClick={(e) => drag.current?.moved && e.preventDefault()}
                  className="mt-5 inline-flex items-center gap-1.5 font-display text-[14px] font-semibold text-white/85 transition-colors hover:text-cyan"
                >
                  Conhecer solução <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="container-x mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Selecionar solução">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={s.title}
            onClick={() => {
              goTo(i);
              pauseThenResume();
            }}
            className="grid h-6 place-items-center px-0.5"
          >
            <span className={cn("block h-1.5 rounded-full transition-all duration-500", i === active ? "w-8 bg-gradient-to-r from-cyan to-violet" : "w-1.5 bg-white/25")} />
          </button>
        ))}
      </div>
    </section>
  );
}
