import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { easeOut, Arrow } from "./motion.jsx";
import { LIGHTS } from "./data.js";

export function Device({ light, className = "", size = "lg" }) {
  const big = size === "lg";
  const glow = light.mode === "off" ? "none" : `0 0 ${big ? 18 : 12}px ${big ? 6 : 4}px ${light.color}aa, 0 0 4px 1px ${light.color}`;
  const anim = light.mode === "blink" ? "led-blink" : light.mode === "fast" ? "led-fast" : "";
  return (
    <div className={`alu relative rounded-[14px] ${big ? "w-[clamp(150px,17vw,230px)] aspect-[0.64]" : "w-[96px] aspect-[0.64]"} ${className}`} aria-label={`Pocket showing ${light.name.toLowerCase()}`} role="img">
      <span key={light.id} className={`led absolute rounded-full ${anim} ${big ? "left-[14%] top-[9%] h-[9px] w-[9px]" : "left-[13%] top-[9%] h-[6px] w-[6px]"}`}
        style={{ backgroundColor: light.color, boxShadow: glow }} />
      <span className={`font-serif absolute right-[8%] bottom-[6%] origin-bottom-right select-none text-[#4d6a80] ${big ? "text-[clamp(44px,5.2vw,72px)]" : "text-[30px]"}`}
        style={{ transform: "rotate(-90deg) translateX(100%)", textShadow: "0 1px 0 #ffffff40, 0 -1px 0 #00000030", lineHeight: 1 }}>Pocket</span>
      <span className={`absolute -right-[3px] top-[30%] w-[3px] rounded-r bg-[#5b7a91] ${big ? "h-[14%]" : "h-[12%]"}`} />
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const devY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const [i, setI] = useState(3);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % LIGHTS.length), 2600);
    return () => clearInterval(t);
  }, []);
  const L = LIGHTS[i];
  const words = ["Pocket's", "light", "turns", "white."];
  const words2 = ["Your", "setup", "guide", "has", "never", "heard", "of", "it."];

  return (
    <section ref={ref} className="px-2 sm:px-2">
      <div className="relative overflow-hidden rounded-[10px] bg-night text-white">
        <motion.img src="./img/l1.jpg" alt="" aria-hidden style={{ y: bgY }}
          className="absolute inset-0 h-[118%] w-full object-cover opacity-30 blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/60 to-night" />
        <div className="relative mx-auto grid max-w-[1240px] gap-10 px-5 pb-14 pt-16 sm:px-8 md:grid-cols-[1.35fr_1fr] md:items-center md:pb-24 md:pt-24">
          <div>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: easeOut }}
              className="mb-5 text-[15px] font-semibold text-white/55">For the Customer Support Specialist role · a sample by Dhruv</motion.p>
            <h1 className="kin text-[clamp(42px,7.4vw,104px)]">
              {words.map((w, k) => (
                <motion.span key={k} className="mr-[0.22em] inline-block" initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: .1 + k * .07, ease: easeOut }}>{w}</motion.span>
              ))}
              <span className="mt-3 block text-[0.6em] leading-[1.02] text-white/45">
                {words2.map((w, k) => (
                  <motion.span key={k} className="mr-[0.22em] inline-block" initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: .45 + k * .05, ease: easeOut }}>{w}</motion.span>
                ))}
              </span>
            </h1>
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .9, ease: easeOut }}
              className="mt-7 max-w-[560px] text-[17px] leading-relaxed text-white/70">
              White means paused. Your docs say so. Your setup guide, where support.heypocketai.com sends people, was last updated on 5 Oct 2025 and lists every light except that one. I mapped where the two disagree and rewrote the answers your support agent should give.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.05, ease: easeOut }}
              className="mt-8 flex flex-wrap gap-3">
              <a href="#decoder" className="btn bg-blue text-white hover:bg-blue2">Try the light decoder <Arrow className="h-4 w-4" /></a>
              <a href="#articles" className="btn border border-white/25 text-white hover:border-white/60">Read the articles</a>
            </motion.div>
          </div>

          <motion.div style={{ y: devY }} className="flex flex-col items-center gap-6">
            <motion.div initial={{ opacity: 0, rotate: -8, y: 40 }} animate={{ opacity: 1, rotate: -6, y: 0 }} transition={{ duration: 1.2, delay: .3, ease: easeOut }}>
              <Device light={L} />
            </motion.div>
            <div className="w-full max-w-[330px] rounded-[8px] border border-white/12 bg-white/[0.06] p-4 backdrop-blur" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={L.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .3 }}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[17px] font-semibold">{L.name}</span>
                    <span className="text-[14px] text-white/60">{L.means}</span>
                  </div>
                  <div className="mono mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[12px]">
                    <span className="text-white/45">docs</span><span className="text-[#7cc4ff]">listed</span>
                    <span className="text-white/45">setup guide</span>
                    <span className={L.guide ? "text-[#7cc4ff]" : "text-amber"}>{L.guide ? "listed" : "not listed"}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
