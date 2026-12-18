"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useIntro } from "@/components/layout/IntroProvider";
import { Button } from "@/components/ui/Button";
import { ParticleWave } from "@/components/effects/ParticleWave";
import { Aurora } from "@/components/effects/Aurora";
import { HeroVisual } from "./HeroVisual";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const TITLE = "Estratégia, tecnologia e inovação para transformar o futuro do seu negócio.";
const HIGHLIGHT = ["tecnologia", "inovação"];

export function Hero() {
  const { ready } = useIntro();
  const state = ready ? "show" : "hidden";
  const words = TITLE.split(" ");

  return (
    <section className="relative isolate overflow-hidden bg-ink text-white" aria-labelledby="hero-title">
      {/* fundo com profundidade: inicia ampliado e "assenta" ao fim da abertura */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        initial={{ scale: 1.12, opacity: 0.4 }}
        animate={ready ? { scale: 1, opacity: 1 } : undefined}
        transition={{ duration: 1.8, ease }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_20%,#131a4a_0%,#0b0f26_45%,#070a1c_100%)]" />
        <Aurora />
        <div className="grid-overlay absolute inset-0 opacity-70" />
        <div className="absolute inset-x-0 bottom-0 h-[58%]">
          <ParticleWave />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </motion.div>

      <div className="container-x relative grid min-h-[100svh] items-center gap-12 pb-16 pt-32 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pb-24 lg:pt-36">
        <motion.div initial="hidden" animate={state} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}>
          <motion.div
            data-reveal
            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[13px] text-white/70 ring-1 ring-white/10 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-cyan opacity-60" style={{ animation: "pulse-ring 2.2s ease-out infinite" }} />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              Soluções digitais para crescimento empresarial
            </span>
          </motion.div>

          <h1 id="hero-title" className="text-[clamp(36px,4.3vw,56px)] font-extrabold leading-[1.04] tracking-[-0.035em]" aria-label={TITLE}>
            {words.map((w, i) => {
              const hl = HIGHLIGHT.includes(w.replace(/[.,]/g, ""));
              return (
                <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] align-bottom">
                  <motion.span
                    data-reveal
                    className={cn("inline-block", hl && "text-gradient")}
                    variants={{
                      hidden: { y: "110%", opacity: 0, filter: "blur(8px)" },
                      show: { y: "0%", opacity: 1, filter: "blur(0px)", transition: { duration: 0.95, ease } },
                    }}
                  >
                    {w}
                  </motion.span>
                  {i < words.length - 1 && "\u00A0"}
                </span>
              );
            })}
          </h1>

          <motion.p
            data-reveal
            variants={{ hidden: { opacity: 0, y: 18, filter: "blur(8px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease, delay: 0.35 } } }}
            className="mt-7 max-w-[560px] text-[17px] leading-relaxed text-white/65 sm:text-[19px]"
          >
            Desenvolvemos soluções digitais personalizadas para empresas que querem conquistar mais clientes, potencializar suas vendas e
            crescer com inteligência.
          </motion.p>

          <motion.div
            data-reveal
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.5 } } }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button href="/contato" size="lg" magnetic event="meeting_request_click" eventLabel="hero_primary" className="whitespace-nowrap">
              Agendar reunião estratégica
            </Button>
            <Button href="/solucoes" size="lg" variant="ghost-light" arrow={false} event="cta_click" eventLabel="hero_secondary" className="whitespace-nowrap">
              Conhecer nossas soluções
            </Button>
          </motion.div>

          <motion.p
            data-reveal
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.8, delay: 0.75 } } }}
            className="mt-10 inline-flex items-center gap-2 text-[13px] text-white/45"
          >
            <MapPin className="h-3.5 w-3.5 text-cyan/80" aria-hidden="true" />
            {siteConfig.location.label}
          </motion.p>
        </motion.div>

        <div className="relative lg:pl-4">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
