"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

export type RevealKind = "up" | "left" | "right" | "scale" | "blur" | "mask" | "fade";

const ease = [0.16, 1, 0.3, 1] as const;

const kinds: Record<RevealKind, Variants> = {
  up: { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -36 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 36 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.94 }, show: { opacity: 1, scale: 1 } },
  blur: { hidden: { opacity: 0, filter: "blur(12px)", y: 12 }, show: { opacity: 1, filter: "blur(0px)", y: 0 } },
  mask: {
    hidden: { opacity: 0, clipPath: "inset(0 0 100% 0)", y: 16 },
    show: { opacity: 1, clipPath: "inset(0 0 0% 0)", y: 0 },
  },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
};

type Props = {
  children: React.ReactNode;
  kind?: RevealKind;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "span" | "p" | "h2" | "h3";
  amount?: number;
};

/** Revelação ao entrar na área visível (uma única vez, sem sumir ao rolar de volta). */
export function Reveal({ children, kind = "up", delay = 0, duration = 0.8, className, as = "div", amount = 0.25 }: Props) {
  const Cmp = motion[as] as typeof motion.div;
  return (
    <Cmp
      data-reveal
      className={className}
      variants={kinds[kind]}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </Cmp>
  );
}

/** Container com stagger para os filhos <RevealItem>. */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  as = "div",
  amount = 0.15,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "ol";
  amount?: number;
}) {
  const Cmp = motion[as] as typeof motion.div;
  return (
    <Cmp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </Cmp>
  );
}

export function RevealItem({
  children,
  kind = "up",
  className,
  as = "div",
  duration = 0.7,
}: {
  children: React.ReactNode;
  kind?: RevealKind;
  className?: string;
  as?: "div" | "li" | "article";
  duration?: number;
}) {
  const Cmp = motion[as] as typeof motion.div;
  return (
    <Cmp data-reveal className={cn(className)} variants={kinds[kind]} transition={{ duration, ease }}>
      {children}
    </Cmp>
  );
}

/** Revela um título palavra por palavra com máscara. */
export function WordsReveal({
  text,
  className,
  highlight = [],
  delay = 0,
  as = "h2",
}: {
  text: string;
  className?: string;
  highlight?: string[];
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const Cmp = motion[as] as typeof motion.h2;
  const words = text.split(" ");
  return (
    <Cmp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: delay } } }}
      aria-label={text}
    >
      {words.map((w, i) => {
        const clean = w.replace(/[.,!?]/g, "");
        const hl = highlight.includes(clean);
        return (
          <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] align-bottom">
            <motion.span
              data-reveal
              className={cn("inline-block", hl && "text-gradient")}
              variants={{
                hidden: { y: "105%", opacity: 0 },
                show: { y: "0%", opacity: 1, transition: { duration: 0.75, ease } },
              }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 && "\u00A0"}
          </span>
        );
      })}
    </Cmp>
  );
}
