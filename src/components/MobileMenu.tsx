import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EASE_ORGANIC } from "../data/catalog";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_LINKS = [
  { href: "#collection", label: "Shop" },
  { href: "#philosophy", label: "Philosophy" },
  { href: "#journal", label: "Journal" },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_ORGANIC }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F4F0E6] p-7 md:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-serif text-[26px] tracking-[-0.03em] text-[#2C221E]">
              plant it.
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center text-[#2C221E]"
            >
              <X className="h-5 w-5 stroke-[1.35]" />
            </button>
          </div>

          <nav className="flex flex-col">
            {MENU_LINKS.map((link, idx) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={onClose}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08 + idx * 0.07,
                  ease: EASE_ORGANIC,
                }}
                className="border-b border-[#3B2F2F]/15 py-5 font-serif text-5xl font-light tracking-[-0.02em] text-[#2C221E]"
              >
                {link.label}
              </motion.a>
            ))}
          </nav>

          <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A6B63]">
            Botanical studio · Rare flora
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
