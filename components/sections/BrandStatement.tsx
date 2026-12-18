"use client";

import { Logo3D } from "@/components/effects/Logo3D";
import { Aurora } from "@/components/effects/Aurora";
import { Reveal, WordsReveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function BrandStatement() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32" aria-labelledby="brand-title">
      <Aurora />
      <div className="grid-overlay absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2 lg:gap-6">
        <Reveal kind="scale" duration={1.2} className="order-2 lg:order-1">
          <Logo3D />
        </Reveal>
        <div className="order-1 lg:order-2">
          <Reveal kind="fade" className="mb-6">
            <Eyebrow tone="dark">Nossa mensagem</Eyebrow>
          </Reveal>
          <WordsReveal
            text={siteConfig.centralMessage}
            highlight={["estratégia", "certa"]}
            className="text-[clamp(30px,4.2vw,50px)] font-bold leading-[1.08] text-white"
          />
          <Reveal kind="blur" delay={0.25}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/60">
              Somos uma parceira estratégica do empresário. Unimos marketing estratégico, tecnologia, desenvolvimento de software,
              inteligência artificial, automação e inteligência comercial para construir o caminho certo de crescimento para cada negócio.
            </p>
          </Reveal>
          <Reveal kind="up" delay={0.4} className="mt-9">
            <Button href="/contato" size="lg" magnetic event="meeting_request_click" eventLabel="brand_statement">
              Agendar reunião estratégica
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
