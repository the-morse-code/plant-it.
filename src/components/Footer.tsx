import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { EASE_ORGANIC } from "../data/catalog";
import { EditorialLink } from "./EditorialLink";

export function Footer() {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    setSubmittedEmail(cleaned);
    setEmail("");
  };

  return (
    <footer className="overflow-hidden border-t border-[#3B2F2F]/15 px-6 pb-8 pt-20 md:px-12 md:pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-14 pb-16 md:grid-cols-12 md:pb-24">
          {/* Newsletter */}
          <div className="md:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A6B63]">
              Seasonal dispatch
            </p>
            <p className="mt-3 max-w-md text-balance font-serif text-2xl font-light italic leading-snug text-[#2C221E] md:text-[28px]">
              Occasional letters on rare releases, kiln firings, and botanical
              care.
            </p>

            {submittedEmail ? (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_ORGANIC }}
                className="mt-7 flex max-w-md items-center gap-2.5 border-b border-[#6B7B65]/50 pb-3 text-[13px] text-[#6B7B65]"
              >
                <Check className="h-4 w-4 shrink-0 stroke-[1.5]" />
                <span>
                  Thank you — seasonal notes will be sent to {submittedEmail}.
                </span>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="group relative mt-7 flex max-w-md items-center border-b border-[#3B2F2F]/25 pb-2.5 transition-colors duration-300 focus-within:border-[#2C221E]"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address for seasonal dispatch"
                  className="w-full bg-transparent text-[14px] font-light text-[#2C221E] placeholder:text-[#7A6B63]/80 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="ml-4 inline-flex min-h-[36px] shrink-0 items-center gap-2 whitespace-nowrap text-[11px] uppercase tracking-[0.2em] text-[#2C221E] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.35]" />
                </button>
              </form>
            )}
          </div>

          {/* Minimal Index & Studio Columns */}
          <div className="grid grid-cols-2 gap-10 text-[11px] uppercase tracking-[0.2em] md:col-span-6 md:justify-items-end">
            <div className="space-y-4">
              <p className="text-[#7A6B63]">Index</p>
              <ul className="flex flex-col items-start space-y-2.5 text-[#3B2F2F]">
                <li>
                  <EditorialLink href="#collection">Collection</EditorialLink>
                </li>
                <li>
                  <EditorialLink href="#philosophy">Philosophy</EditorialLink>
                </li>
                <li>
                  <EditorialLink href="#journal">Journal</EditorialLink>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <p className="text-[#7A6B63]">Studio</p>
              <ul className="space-y-2.5 text-[#3B2F2F]">
                <li>Thu – Sun, 11–18</li>
                <li className="normal-case tracking-[0.04em]">
                  hello@plantit.studio
                </li>
                <li>Kyoto · Copenhagen</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized Wordmark Stretching Across the Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.05, ease: EASE_ORGANIC }}
          className="border-t border-[#3B2F2F]/15 pt-5"
        >
          <div className="select-none text-center font-serif text-[21vw] font-light leading-[0.82] tracking-[-0.045em] text-[#2C221E] md:text-[18.5vw]">
            plant it.
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-2 text-[11px] tracking-[0.16em] text-[#7A6B63] sm:flex-row">
            <span>© {new Date().getFullYear()} plant it.</span>
            <span>Soil, clay &amp; patience</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
