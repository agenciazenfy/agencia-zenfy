"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, RotateCcw, Subtitles, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { track } from "@/lib/track";

const VIDEO = {
  hd: "/video/zenfy-vsl-1080.mp4",
  sd: "/video/zenfy-vsl-720.mp4",
  poster: "/video/zenfy-vsl-poster.webp",
  duration: "2:00",
};

/**
 * VSL "Como a Zenfy funciona".
 * Não pesa no carregamento: até o clique, apenas a imagem de capa (otimizada e
 * carregada sob demanda) é baixada. O vídeo só é requisitado quando o visitante
 * clica em assistir — em celulares, na versão 720p, mais leve.
 */
export function VslSection() {
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const marks = useRef(new Set<number>());

  const src = () => {
    if (typeof window === "undefined") return VIDEO.hd;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = conn?.saveData || (conn?.effectiveType && /(^|-)2g|3g/.test(conn.effectiveType));
    return window.innerWidth < 900 || slow ? VIDEO.sd : VIDEO.hd;
  };

  const start = () => {
    setEnded(false);
    setPlaying(true);
    track("vsl_play");
  };

  useEffect(() => {
    if (!playing) return;
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {});
  }, [playing]);

  const onTime = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const pct = Math.floor((v.currentTime / v.duration) * 4) * 25;
    if (pct > 0 && pct < 100 && !marks.current.has(pct)) {
      marks.current.add(pct);
      track("vsl_progress", { percent: pct });
    }
  };

  return (
    <section id="video" className="relative isolate overflow-hidden bg-ink pb-24 pt-10 text-white sm:pb-32 sm:pt-16" aria-labelledby="video-title">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/15 blur-[120px]" />
      <div className="grid-overlay pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div className="container-x">
        <SectionHeading
          align="center"
          tone="dark"
          eyebrow="Em 2 minutos"
          title="Entenda como a Zenfy funciona."
          highlight={["Zenfy"]}
          subtitle="Como unimos estratégia, tecnologia e inteligência para construir o caminho certo de crescimento para cada empresa."
        />

        <Reveal kind="scale" duration={1} amount={0.2} className="mx-auto mt-12 max-w-[1080px]">
          <div className="gradient-border relative rounded-[22px] bg-[#0b0f26] p-1.5 shadow-[0_50px_120px_-40px_rgb(20_84_237/0.7)] sm:rounded-[30px] sm:p-2">
            <div className="relative aspect-video overflow-hidden rounded-[17px] bg-black sm:rounded-[24px]">
              {playing ? (
                <video
                  ref={videoRef}
                  className="absolute inset-0 h-full w-full"
                  src={src()}
                  poster={VIDEO.poster}
                  controls
                  playsInline
                  preload="auto"
                  onTimeUpdate={onTime}
                  onEnded={() => {
                    setEnded(true);
                    track("vsl_complete");
                  }}
                >
                  Seu navegador não suporta vídeos.
                </video>
              ) : (
                <button type="button" onClick={start} className="group absolute inset-0 block h-full w-full text-left" aria-label="Assistir ao vídeo: Entenda como a Zenfy funciona (2 minutos)">
                  <Image
                    src={VIDEO.poster}
                    alt=""
                    fill
                    sizes="(min-width: 1120px) 1080px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/20" />
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="relative grid h-20 w-20 place-items-center rounded-full bg-[linear-gradient(135deg,#16c8f4,#1454ed_50%,#7028ee)] shadow-[0_20px_50px_-10px_rgb(20_84_237/0.9)] transition-transform duration-300 group-hover:scale-110 sm:h-28 sm:w-28">
                      <span className="absolute inset-0 rounded-full border-2 border-white/40" style={{ animation: "pulse-ring 2.4s ease-out infinite" }} />
                      <Play className="ml-1 h-8 w-8 fill-white text-white sm:h-11 sm:w-11" />
                    </span>
                  </span>
                  <span className="absolute bottom-3 left-3 flex flex-wrap gap-2 sm:bottom-6 sm:left-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 text-[12px] font-semibold backdrop-blur sm:text-[13px]">
                      <Clock3 className="h-3.5 w-3.5 text-cyan" /> {VIDEO.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 text-[12px] font-semibold backdrop-blur sm:text-[13px]">
                      <Subtitles className="h-3.5 w-3.5 text-cyan" /> Com legendas
                    </span>
                  </span>
                </button>
              )}

              <AnimatePresence>
                {ended && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 grid place-items-center bg-ink/85 p-6 text-center backdrop-blur-sm"
                  >
                    <div>
                      <p className="font-display text-[22px] font-bold sm:text-[32px]">Pronto para o próximo passo?</p>
                      <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row">
                        <Button href="/contato" size="lg" event="meeting_request_click" eventLabel="vsl_end">
                          Agendar reunião estratégica
                        </Button>
                        <button
                          type="button"
                          onClick={() => {
                            setEnded(false);
                            const v = videoRef.current;
                            if (v) {
                              v.currentTime = 0;
                              v.play().catch(() => {});
                            }
                          }}
                          className="inline-flex items-center gap-2 rounded-full px-4 py-3 font-display text-[14px] font-semibold text-white/70 hover:text-white"
                        >
                          <RotateCcw className="h-4 w-4" /> Assistir novamente
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <Reveal kind="up" delay={0.1} className="mt-10 flex flex-col items-center gap-3 text-center">
          <Button href="/contato" size="lg" magnetic event="meeting_request_click" eventLabel="vsl_below">
            Agendar reunião estratégica
          </Button>
          <p className="text-[13px] text-white/45">Sem compromisso: primeiro entendemos o seu negócio.</p>
        </Reveal>
      </div>
    </section>
  );
}
