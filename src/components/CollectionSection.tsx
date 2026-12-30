import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  COLLECTION,
  EASE_ORGANIC,
  type BotanicalProduct,
  type ProductCategory,
} from "../data/catalog";
import { BotanicalImage } from "./BotanicalImage";

type FilterOption = "All" | ProductCategory;

interface CollectionSectionProps {
  onSelectProduct: (product: BotanicalProduct) => void;
  onQuickAdd: (product: BotanicalProduct) => void;
}

export function CollectionSection({
  onSelectProduct,
  onQuickAdd,
}: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");

  const filteredItems =
    activeCategory === "All"
      ? COLLECTION
      : COLLECTION.filter((item) => item.category === activeCategory);

  const filterTabs: FilterOption[] = ["All", "Flora", "Vessels"];

  return (
    <section
      id="collection"
      className="mx-auto max-w-7xl px-6 py-24 md:px-12 md:py-32"
    >
      {/* Section Header & Interactive Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.85, ease: EASE_ORGANIC }}
        className="mb-14 flex flex-col justify-between gap-6 border-b border-[#3B2F2F]/15 pb-7 md:mb-20 md:flex-row md:items-end"
      >
        <div>
          <p className="mb-2.5 text-[11px] uppercase tracking-[0.24em] text-[#7A6B63]">
            01. Curated specimens
          </p>
          <h2 className="text-balance font-serif text-4xl font-light tracking-[-0.025em] text-[#2C221E] md:text-6xl">
            The <span className="italic">Collection</span>
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter collection by category"
          className="flex items-center gap-7 text-[11px] uppercase tracking-[0.22em]"
        >
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab)}
                className={`relative min-h-[40px] shrink-0 whitespace-nowrap pb-1 transition-colors duration-200 ${
                  isActive
                    ? "text-[#2C221E]"
                    : "text-[#7A6B63] hover:text-[#2C221E]"
                }`}
              >
                {tab}
                {isActive && (
                  <motion.span
                    layoutId="collectionFilterUnderline"
                    transition={{ duration: 0.45, ease: EASE_ORGANIC }}
                    className="absolute bottom-1 left-0 right-0 h-[1px] bg-[#3B2F2F]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Asymmetrical 3-Column Gallery */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-20"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.8,
                delay: (idx % 3) * 0.08,
                ease: EASE_ORGANIC,
              }}
              className={`group flex flex-col ${
                activeCategory === "All" ? item.offsetClass : ""
              }`}
            >
              {/* Framed clickable specimen image */}
              <button
                type="button"
                onClick={() => onSelectProduct(item)}
                aria-label={`Inspect ${item.name}`}
                className="relative block w-full overflow-hidden border border-[#3B2F2F]/15 bg-[#ECE6D8] p-2.5 text-left transition-colors duration-500 group-hover:border-[#3B2F2F]/35"
              >
                <div className={`relative overflow-hidden ${item.aspect}`}>
                  <BotanicalImage
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#2C221E]/0 transition-colors duration-500 group-hover:bg-[#2C221E]/[0.05]"
                  />
                </div>
              </button>

              {/* Clean unboxed metadata */}
              <div className="mt-4 flex flex-1 flex-col justify-between border-b border-[#3B2F2F]/15 pb-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                <div>
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#7A6B63]">
                    <span>No. {item.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="text-left font-serif text-[26px] font-normal leading-tight tracking-[-0.015em] text-[#2C221E] transition-colors duration-200 hover:text-[#9E6B55]"
                    >
                      {item.name}
                    </button>
                    <span className="shrink-0 text-[15px] font-light tabular-nums text-[#3B2F2F]">
                      ${item.price}
                    </span>
                  </div>

                  <p className="mt-0.5 font-serif text-[15px] italic text-[#7A6B63]">
                    {item.latin}
                  </p>
                </div>

                {/* Subtle inline actions */}
                <div className="mt-4 flex items-center justify-between gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="inline-flex min-h-[32px] items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-[#7A6B63] transition-colors duration-200 hover:text-[#2C221E]"
                  >
                    <span>Quick view</span>
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.35]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onQuickAdd(item)}
                    className="group/btn relative min-h-[32px] text-[11px] uppercase tracking-[0.18em] text-[#3B2F2F] transition-colors duration-200 hover:text-[#6B7B65]"
                  >
                    <span>Add to cart</span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#6B7B65] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:scale-x-100"
                    />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}

          {/* Editorial Monograph Block completing the asymmetrical 3-column second row */}
          {activeCategory === "All" && (
            <motion.aside
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: 0.14, ease: EASE_ORGANIC }}
              className="flex flex-col justify-between border border-[#3B2F2F]/15 bg-[#ECE6D8]/55 p-8 md:col-span-1 lg:col-span-2 lg:mt-10 lg:p-12"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A6B63]">
                  Shade house note
                </p>
                <h3 className="mt-4 max-w-xl text-balance font-serif text-3xl font-light leading-[1.2] text-[#2C221E] md:text-[42px]">
                  Every specimen is acclimated for{" "}
                  <span className="italic text-[#6B7B65]">twenty-one days</span>{" "}
                  in filtered indoor light before leaving the studio.
                </h3>
                <p className="mt-5 max-w-lg text-[15px] font-light leading-relaxed text-[#7A6B63]">
                  We pair mature roots with hand-blended volcanic pumice, aged
                  pine bark, and unglazed earthenware—free from peat or
                  synthetic coatings—so each plant arrives settled into its
                  quiet pace.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#3B2F2F]/15 pt-7 sm:grid-cols-3">
                <div>
                  <p className="font-serif text-2xl font-light tabular-nums text-[#2C221E]">
                    21 days
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#7A6B63]">
                    Indoor acclimation
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-light tabular-nums text-[#2C221E]">
                    1040°C
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#7A6B63]">
                    Open-kiln clay firing
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-light text-[#2C221E]">
                    Peat-free
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#7A6B63]">
                    Mineral soil blend
                  </p>
                </div>
              </div>

              <div className="mt-9">
                <a
                  href="#philosophy"
                  className="group relative inline-flex items-center gap-2 py-1 text-[11px] uppercase tracking-[0.22em] text-[#2C221E]"
                >
                  <span>Read our philosophy</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-100 bg-[#3B2F2F]/40 transition-colors duration-300 group-hover:bg-[#3B2F2F]"
                  />
                </a>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
