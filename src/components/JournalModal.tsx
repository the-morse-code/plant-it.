import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EASE_ORGANIC, type JournalEntry } from "../data/catalog";
import { BotanicalImage } from "./BotanicalImage";

interface JournalModalProps {
  entry: JournalEntry | null;
  onClose: () => void;
}

export function JournalModal({ entry, onClose }: JournalModalProps) {
  return (
    <AnimatePresence>
      {entry && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_ORGANIC }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C221E]/45 p-4 backdrop-blur-sm md:p-8"
        >
          <motion.article
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.5, ease: EASE_ORGANIC }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="journal-modal-title"
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#3B2F2F]/20 bg-[#F4F0E6] p-7 md:p-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close journal entry"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center text-[#7A6B63] transition-colors duration-200 hover:text-[#2C221E]"
            >
              <X className="h-4 w-4 stroke-[1.35]" />
            </button>

            <p className="pr-10 text-[11px] uppercase tracking-[0.2em] text-[#7A6B63]">
              {entry.issue} · {entry.date} · {entry.readTime}
            </p>

            <h3
              id="journal-modal-title"
              className="mt-4 text-balance font-serif text-4xl font-light leading-[1.12] tracking-[-0.02em] text-[#2C221E] md:text-[42px]"
            >
              {entry.title}
            </h3>

            <div className="my-8 border border-[#3B2F2F]/15 bg-[#ECE6D8] p-2">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <BotanicalImage
                  src={entry.image}
                  alt={entry.imageAlt}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-5 font-serif text-[21px] font-light leading-[1.6] text-[#2C221E]">
              {entry.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-9 border-t border-[#3B2F2F]/15 pt-5 font-serif text-base italic text-[#7A6B63]">
              — {entry.closingNote}
            </p>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
