"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowDownRight } from "lucide-react";

const easing = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: { opacity: reducedMotion ? 1 : 0.82, y: reducedMotion ? 0 : 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reducedMotion ? 0 : 0.85, delay: reducedMotion ? 0 : delay, ease: easing },
  });

  return (
    <section id="top" aria-labelledby="hero-title" className="premium-hero selection:bg-accent selection:text-background relative mx-auto flex min-h-[calc(100svh-64px)] w-full max-w-[1472px] flex-col justify-center px-5 py-20 sm:px-10 lg:min-h-[calc(100svh-76px)] lg:px-0 lg:py-24">
      <motion.div initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}>
        <motion.div {...reveal(0)} className="mb-8 flex items-center gap-3 sm:mb-10">
          <motion.span aria-hidden="true" className="h-px w-8 origin-left bg-accent" initial={{ scaleX: reducedMotion ? 1 : 0 }} animate={{ scaleX: 1 }} transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.08, ease: easing }} />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px]">WEB DEVELOPER <span className="px-1.5 text-zinc-600">/</span> INDIA</span>
        </motion.div>
        <h1 id="hero-title" className="font-display text-[clamp(3.65rem,10.2vw,11.8rem)] font-medium leading-[0.84] tracking-[-0.078em] text-foreground">
          <motion.span className="block whitespace-nowrap" {...reveal(0.14)}>Ideas into</motion.span>
          <motion.span className="mt-2 block whitespace-nowrap font-serif font-normal italic tracking-[-0.055em] text-accent sm:mt-3" {...reveal(0.3)}>
            interfaces<motion.span aria-hidden="true" className="ml-2 inline-block h-[0.105em] w-[0.105em] translate-y-[-0.02em] rounded-[1px] bg-mustard align-baseline" initial={{ scale: reducedMotion ? 1 : 0.72 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 430, damping: 17, delay: reducedMotion ? 0 : 1.2 }} />
          </motion.span>
        </h1>
        <div className="mt-10 flex flex-col gap-7 sm:mt-12 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <motion.p {...reveal(0.56)} className="max-w-sm text-[15px] font-light leading-[1.8] text-muted sm:text-base">Full-stack developer building thoughtful digital experiences and exploring what comes next in AI.</motion.p>
          <motion.div {...reveal(0.68)} className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#projects" className="group flex min-h-12 items-center justify-between gap-8 border border-accent bg-accent px-5 py-3 text-sm font-medium text-[#0f0f0f] transition-colors duration-300 hover:bg-[#ff947f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:justify-center">Explore projects<ArrowDownRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" /></a>
            <a href="/resume.pdf" download className="group flex min-h-12 items-center justify-between gap-8 border border-white/20 bg-transparent px-5 py-3 text-sm font-medium text-foreground transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:justify-center">Download resume<ArrowDown size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-1" /></a>
          </motion.div>
        </div>
      </motion.div>
      <motion.p aria-label="Building on the web, since 2021" style={{ writingMode: "vertical-rl" }} initial={{ opacity: reducedMotion ? 1 : 0.82, x: reducedMotion ? 0 : 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : 1, ease: easing }} className="absolute right-0 top-1/2 hidden -translate-y-1/2 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500 lg:block">BUILDING ON THE WEB <span className="my-2 text-accent">&mdash;</span> SINCE 2021</motion.p>
    </section>
  );
}
