"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Bot, Megaphone, Contact, Funnel, Sparkles, Database, TrendingUp } from "lucide-react";
import { useEffect } from "react";
import { useIntro } from "@/components/layout/IntroProvider";
import { useFinePointer } from "@/hooks/useFinePointer";
import { useInViewPause } from "@/hooks/useInViewPause";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

function useDepth(mx: MotionValue<number>, my: MotionValue<number>, depth: number) {
  const x = useSpring(useTransform(mx, (v) => v * depth), { stiffness: 70, damping: 18 });
  const y = useSpring(useTransform(my, (v) => v * depth), { stiffness: 70, damping: 18 });
  return { x, y };
}

function Glass({ className, children, solid = true }: { className?: string; children: React.ReactNode; solid?: boolean }) {
  return (
    <div
      className={cn(
        "gradient-border rounded-2xl shadow-[0_30px_60px_-24px_rgb(0_0_0/0.75)] backdrop-blur-xl",
        solid
          ? "bg-[linear-gradient(160deg,rgb(34_42_102/0.92),rgb(14_18_48/0.94))]"
          : "bg-[linear-gradient(160deg,rgb(255_255_255/0.1),rgb(255_255_255/0.03))]",
        className,
      )}
      style={{ ["--gb" as string]: "linear-gradient(150deg, rgb(255 255 255 / 0.35), rgb(255 255 255 / 0.05) 40%, rgb(22 200 244 / 0.25) 75%, rgb(166 60 239 / 0.4))" }}
    >
      {children}
    </div>
  );
}

export function HeroVisual() {
  const { ready } = useIntro();
  const fine = useFinePointer();
  const { ref, inView } = useInViewPause<HTMLDivElement>("0px");
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  useEffect(() => {
    if (!fine) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [fine, mx, my]);

  const d1 = useDepth(mx, my, -14);
  const d2 = useDepth(mx, my, 26);
  const d3 = useDepth(mx, my, -30);
  const d4 = useDepth(mx, my, 20);
  const d5 = useDepth(mx, my, 38);

  const item = (delay: number) => ({
    initial: { opacity: 0, y: 30, scale: 0.92, filter: "blur(10px)" },
    animate: ready ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : undefined,
    transition: { duration: 1.1, ease, delay },
  });

  return (
    <div ref={ref} className={cn("relative mx-auto aspect-[1/0.95] w-full max-w-[600px] select-none", !inView && "is-paused")} aria-hidden="true">
      {/* núcleo luminoso */}
      <motion.div {...item(0.35)} className="absolute inset-[14%]">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgb(20_84_237/0.5),rgb(112_40_238/0.2)_60%,transparent)] blur-2xl" />
        <div
          className="absolute inset-[6%] rounded-full opacity-70"
          style={{
            background: "conic-gradient(from 0deg, transparent 0deg, rgb(22 200 244 / 0.7) 60deg, transparent 120deg, rgb(166 60 239 / 0.6) 220deg, transparent 300deg)",
            WebkitMask: "radial-gradient(closest-side, transparent 96%, #000 97%, #000 99%, transparent 100%)",
            mask: "radial-gradient(closest-side, transparent 96%, #000 97%, #000 99%, transparent 100%)",
            animation: "spin-slow 14s linear infinite",
          }}
        />
        <div className="absolute inset-[18%] rounded-full border border-white/[0.06]" />
        <div className="absolute inset-[-4%] rounded-full border border-dashed border-white/[0.07]" style={{ animation: "spin-slow 80s linear infinite reverse" }} />
      </motion.div>

      {/* painel principal — crescimento */}
      <motion.div style={d1} className="absolute left-[10%] right-[8%] top-[19%]">
        <motion.div {...item(0.5)}>
          <Glass solid={false} className="p-4 pb-16 sm:p-6 sm:pb-20">
            <div className="flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/25" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/10" />
              </div>
              <span className="rounded-full bg-white/[0.06] px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                Crescimento
              </span>
            </div>
            <div className="mt-4 flex items-end gap-4">
              <div className="flex-1">
                <p className="font-display text-[15px] font-bold text-white/90">Visão de crescimento</p>
                <p className="mt-1 text-[11px] text-white/45">Marketing, vendas e tecnologia conectados</p>
              </div>
              <TrendingUp className="h-5 w-5 text-cyan" />
            </div>
            <svg viewBox="0 0 320 120" className="mt-3 h-auto w-full overflow-visible">
              <defs>
                <linearGradient id="hv-line" x1="0" x2="1">
                  <stop offset="0" stopColor="#16C8F4" />
                  <stop offset="0.55" stopColor="#1454ED" />
                  <stop offset="1" stopColor="#A63CEF" />
                </linearGradient>
                <linearGradient id="hv-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1454ED" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#1454ED" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[30, 60, 90].map((y) => (
                <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="white" strokeOpacity="0.06" />
              ))}
              <path d="M0 100 C40 96 60 84 90 80 S140 74 170 58 S230 48 260 30 S300 14 320 10 L320 120 L0 120Z" fill="url(#hv-area)" />
              <path
                d="M0 100 C40 96 60 84 90 80 S140 74 170 58 S230 48 260 30 S300 14 320 10"
                fill="none"
                stroke="url(#hv-line)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="600"
                style={{ animation: "demo-draw 7s ease-in-out infinite" }}
              />
              <circle cx="320" cy="10" r="5" fill="#16C8F4" style={{ animation: "demo-pulse-dot 2s ease-in-out infinite" }} />
            </svg>
          </Glass>
        </motion.div>
      </motion.div>

      {/* automação com IA */}
      <motion.div style={d2} className="absolute right-0 top-[3%] w-[44%]">
        <motion.div {...item(0.7)} style={{ animation: "float-y 6s ease-in-out infinite" }}>
          <Glass className="p-3.5">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-purple to-violet">
                <Bot className="h-4 w-4 text-white" />
              </span>
              <span className="font-display text-[11px] font-semibold text-white/80">Automação com IA</span>
            </div>
            <div className="relative mt-3 flex items-center justify-between">
              <div className="absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-cyan/50 via-electric/60 to-violet/60" />
              {[Sparkles, Database, Contact].map((I, i) => (
                <span
                  key={i}
                  className="relative grid h-8 w-8 place-items-center rounded-lg border bg-ink/80"
                  style={{ animation: `demo-node 3s ease-in-out ${i * 1}s infinite` }}
                >
                  <I className="h-3.5 w-3.5 text-white/80" />
                </span>
              ))}
            </div>
          </Glass>
        </motion.div>
      </motion.div>

      {/* campanhas */}
      <motion.div style={d3} className="absolute left-0 top-[1%] w-[34%]">
        <motion.div {...item(0.85)} style={{ animation: "float-y 7s ease-in-out 1s infinite" }}>
          <Glass className="p-3.5">
            <div className="flex items-center justify-between">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-cyan to-electric">
                <Megaphone className="h-3.5 w-3.5 text-white" />
              </span>
              <span className="relative h-4 w-7 rounded-full bg-cyan/80">
                <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-white" />
              </span>
            </div>
            <p className="mt-2.5 font-display text-[11px] font-semibold text-white/80">Campanhas</p>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/10">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-cyan to-electric" />
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10">
                <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-electric to-purple" />
              </div>
            </div>
          </Glass>
        </motion.div>
      </motion.div>

      {/* pipeline comercial */}
      <motion.div style={d4} className="absolute bottom-0 left-0 w-[50%]">
        <motion.div {...item(1)} style={{ animation: "float-y 8s ease-in-out .5s infinite" }}>
          <Glass className="p-3.5">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-electric to-purple">
                <Contact className="h-3.5 w-3.5 text-white" />
              </span>
              <span className="font-display text-[11px] font-semibold text-white/80">Pipeline comercial</span>
            </div>
            <div className="relative mt-3 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((c) => (
                <div key={c} className="h-14 rounded-lg bg-white/[0.04] p-1.5">
                  <div className="h-1 w-8 rounded-full bg-white/15" />
                </div>
              ))}
              <div
                className="absolute left-0 top-[22px] h-6 w-[calc((100%-16px)/3)] px-1.5"
                style={{ animation: "demo-move-right 6s cubic-bezier(.6,0,.2,1) infinite" }}
              >
                <div className="flex h-full items-center gap-1.5 rounded-md bg-gradient-to-r from-electric/70 to-purple/70 px-1.5 shadow-lg">
                  <span className="h-3 w-3 rounded-full bg-white/80" />
                  <span className="h-1 flex-1 rounded-full bg-white/50" />
                </div>
              </div>
            </div>
          </Glass>
        </motion.div>
      </motion.div>

      {/* funil */}
      <motion.div style={d5} className="absolute bottom-[5%] right-0 w-[33%]">
        <motion.div {...item(1.15)} style={{ animation: "float-y 6.5s ease-in-out 2s infinite" }}>
          <Glass className="p-3.5">
            <div className="flex items-center gap-2">
              <Funnel className="h-4 w-4 text-violet" />
              <span className="font-display text-[11px] font-semibold text-white/80">Funil</span>
            </div>
            <div className="mt-3 flex flex-col items-center gap-1">
              {[100, 76, 52, 30].map((w, i) => (
                <span
                  key={w}
                  className="block h-2.5 rounded-sm"
                  style={{
                    width: `${w}%`,
                    background: `linear-gradient(90deg, ${["#16C8F4", "#1454ED", "#7028EE", "#A63CEF"][i]}, transparent 140%)`,
                    opacity: 0.85,
                  }}
                />
              ))}
            </div>
          </Glass>
        </motion.div>
      </motion.div>
    </div>
  );
}
