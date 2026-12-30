import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { EASE_ORGANIC, HERO_IMAGE } from "../data/catalog";
import { BotanicalImage } from "./BotanicalImage";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "11%"]);
  const headlineParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between px-6 pb-10 pt-24 md:px-12 md:pb-12 md:pt-28"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center">
        {/* Subtle editorial caption */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: EASE_ORGANIC }}
          className="mb-3 text-[11px] uppercase tracking-[0.26em] text-[#7A6B63]"
        >
          Botanical studio · Rare flora &amp; earth
        </motion.p>

        {/* Massive masked wordmark reveal */}
        <motion.div
          style={{ y: headlineParallaxY }}
          className="overflow-hidden px-2 py-1 text-center"
        >
          <motion.h1
            initial={{ y: "112%", clipPath: "inset(0 0 100% 0)" }}
            animate={{ y: "0%", clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 1.2, ease: EASE_ORGANIC }}
            className="font-serif text-[clamp(4.25rem,12.5vw,10.25rem)] font-light leading-[0.9] tracking-[-0.04em] text-[#2C221E]"
          >
            plant it.
          </motion.h1>
        </motion.div>

        {/* Poetic subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.42, ease: EASE_ORGANIC }}
          className="mt-4 max-w-lg text-balance text-center font-serif text-xl font-light italic leading-relaxed text-[#7A6B63] md:mt-5 md:text-[23px]"
        >
          Cultivating <span className="text-[#3B2F2F]">quiet</span> spaces with
          rare flora and earthy vessels.
        </motion.p>

        {/* Framed moody botanical photograph scaling down from 1.08 to 1.0 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.3, ease: EASE_ORGANIC }}
          className="relative mt-9 w-full max-w-4xl border border-[#3B2F2F]/15 p-2.5 md:mt-11 md:p-3.5"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#ECE6D8]">
            <motion.div
              initial={{ scale: 1.08 }}
              animate={{ scale: 1.0 }}
              transition={{ duration: 1.65, ease: EASE_ORGANIC }}
              style={{ y: imageParallaxY }}
              className="h-[112%] w-full -mt-[2%]"
            >
              <BotanicalImage
                src={HERO_IMAGE}
                loading="eager"
                alt="Sculptural olive tree in a hand-thrown stoneware vessel beside a sunlit limewash plaster wall"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#2C221E]/[0.03]"
            />
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-4 px-1 text-[11px] tracking-[0.14em] text-[#7A6B63]">
            <span>Figure 01 · Olea europaea in afternoon light</span>
            <span className="hidden sm:inline">Shade House Archive</span>
          </div>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.85, ease: EASE_ORGANIC }}
        className="mx-auto mt-8 flex flex-col items-center gap-2"
      >
        <a
          href="#collection"
          aria-label="Scroll to the collection"
          className="group flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#7A6B63] transition-colors duration-200 hover:text-[#2C221E]"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-flex"
          >
            <ArrowDown className="h-3.5 w-3.5 stroke-[1.25]" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
