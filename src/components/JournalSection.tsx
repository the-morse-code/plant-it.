import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  EASE_ORGANIC,
  JOURNAL_ENTRIES,
  type JournalEntry,
} from "../data/catalog";

interface JournalSectionProps {
  onSelectEntry: (entry: JournalEntry) => void;
}

export function JournalSection({ onSelectEntry }: JournalSectionProps) {
  return (
    <section
      id="journal"
      className="border-t border-[#3B2F2F]/15 px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, ease: EASE_ORGANIC }}
          className="mb-12 flex flex-col justify-between gap-4 border-b border-[#3B2F2F]/15 pb-7 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-2.5 text-[11px] uppercase tracking-[0.24em] text-[#7A6B63]">
              03. Field notes
            </p>
            <h2 className="font-serif text-4xl font-light tracking-[-0.025em] text-[#2C221E] md:text-5xl">
              The <span className="italic">Journal</span>
            </h2>
          </div>
          <p className="max-w-xs text-[14px] font-light leading-relaxed text-[#7A6B63]">
            Essays on seasonal dormancy, clay patina, and shaping calm interior
            ecosystems.
          </p>
        </motion.div>

        {/* Hairline-ruled editorial index rows */}
        <div className="divide-y divide-[#3B2F2F]/15 border-b border-[#3B2F2F]/15">
          {JOURNAL_ENTRIES.map((entry, idx) => (
            <motion.button
              key={entry.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: idx * 0.08,
                ease: EASE_ORGANIC,
              }}
              onClick={() => onSelectEntry(entry)}
              className="group grid w-full grid-cols-1 items-baseline gap-4 py-8 text-left transition-colors duration-300 hover:bg-[#ECE6D8]/40 md:grid-cols-12 md:gap-8 md:px-3 md:py-10"
            >
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#7A6B63] md:col-span-3">
                <span className="tabular-nums">{entry.number}</span>
                <span aria-hidden="true">·</span>
                <span>{entry.issue}</span>
              </div>

              <div className="md:col-span-6">
                <h3 className="font-serif text-3xl font-light leading-tight tracking-[-0.015em] text-[#2C221E] transition-colors duration-300 group-hover:text-[#9E6B55] md:text-[34px]">
                  {entry.title}
                </h3>
                <p className="mt-2 max-w-xl text-[14px] font-light leading-relaxed text-[#7A6B63]">
                  {entry.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-[#7A6B63] md:col-span-3 md:justify-end">
                <span>{entry.readTime}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center text-[#2C221E] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
                >
                  <ArrowRight className="h-4 w-4 stroke-[1.25]" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
