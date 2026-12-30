import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EASE_ORGANIC, PHILOSOPHY_IMAGE } from "../data/catalog";
import { BotanicalImage } from "./BotanicalImage";

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="border-t border-[#3B2F2F]/15 px-6 py-24 md:px-12 md:py-36"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Sticky Left Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: EASE_ORGANIC }}
            >
              <p className="mb-3 text-[11px] uppercase tracking-[0.24em] text-[#7A6B63]">
                02. Ethos &amp; pace
              </p>
              <h2 className="text-balance font-serif text-5xl font-light leading-[0.98] tracking-[-0.03em] text-[#2C221E] md:text-6xl">
                Rooted in <span className="italic text-[#6B7B65]">patience.</span>
              </h2>
              <p className="mt-6 max-w-sm text-[15px] font-light leading-relaxed text-[#7A6B63]">
                We approach indoor botany as slow architecture—pairing living
                trees and woodland mosses with mineral soils and unglazed earth.
              </p>

              {/* Hairline studio notes */}
              <dl className="mt-10 divide-y divide-[#3B2F2F]/15 border-y border-[#3B2F2F]/15 text-[12px]">
                <div className="flex items-center justify-between py-3.5">
                  <dt className="uppercase tracking-[0.16em] text-[#7A6B63]">
                    Substrate
                  </dt>
                  <dd className="text-[#2C221E]">Peat-free volcanic pumice</dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="uppercase tracking-[0.16em] text-[#7A6B63]">
                    Clay firing
                  </dt>
                  <dd className="tabular-nums text-[#2C221E]">
                    1040°C open kiln
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="uppercase tracking-[0.16em] text-[#7A6B63]">
                    Acclimation
                  </dt>
                  <dd className="tabular-nums text-[#2C221E]">
                    21 days shade house
                  </dd>
                </div>
              </dl>
            </motion.div>
          </div>
        </div>

        {/* Scrolling Right Editorial Column */}
        <div className="space-y-14 lg:col-span-7">
          {/* Framed Parallax Botanical Shadow Study */}
          <motion.figure
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.95, ease: EASE_ORGANIC }}
            className="border border-[#3B2F2F]/15 bg-[#ECE6D8]/40 p-2.5 md:p-3"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE6D8]">
              <motion.div
                style={{ y: imageParallaxY }}
                className="h-[114%] w-full -mt-[7%]"
              >
                <BotanicalImage
                  src={PHILOSOPHY_IMAGE}
                  alt="Olive branch shadows cast across a warm limewash plaster wall beside an unglazed terracotta vessel"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between gap-4 px-1 text-[11px] tracking-[0.14em] text-[#7A6B63]">
              <span>Light &amp; shadow study · Courtyard wall</span>
              <span className="tabular-nums">16:40</span>
            </figcaption>
          </motion.figure>

          {/* Editorial Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE_ORGANIC }}
            className="max-w-[62ch] space-y-8 font-serif text-[25px] font-light leading-[1.52] text-[#2C221E] md:text-[29px]"
          >
            <p>
              Modern interiors are built for speed, yet nothing living thrives
              in haste. At <span className="italic">plant it.</span>, every
              olive tree and ficus spends three quiet weeks acclimating to
              ambient light before ever entering a home.
            </p>
            <p className="text-[#7A6B63]">
              Our soils are blended weekly by hand—crushed volcanic scoria, aged
              pine bark, and sifted humus—free from synthetic fertilizers or
              peat. Paired with breathable raw terracotta, roots establish an
              unhurried rhythm.
            </p>
            <p>
              To live beside botanicals is to notice the arc of late sun across
              plaster, to watch a single leaf unfurl over ten silent days, and
              to let a room exhale.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
