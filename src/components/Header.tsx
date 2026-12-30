import { useEffect, useState } from "react";
import { EditorialLink } from "./EditorialLink";

interface HeaderProps {
  totalItems: number;
  onOpenCart: () => void;
  onOpenMobileMenu: () => void;
}

export function Header({
  totalItems,
  onOpenCart,
  onOpenMobileMenu,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled
          ? "border-b border-[#3B2F2F]/15 bg-[#F4F0E6]/90 py-3.5 backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 md:px-12">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="shrink-0 whitespace-nowrap font-serif text-[26px] font-normal leading-none tracking-[-0.03em] text-[#2C221E] transition-opacity duration-200 hover:opacity-70"
        >
          plant it.
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-10 text-[11px] uppercase tracking-[0.22em] text-[#3B2F2F] md:flex"
        >
          <EditorialLink href="#collection">Shop</EditorialLink>
          <EditorialLink href="#philosophy">Philosophy</EditorialLink>
          <EditorialLink href="#journal">Journal</EditorialLink>
        </nav>

        {/* Zone 3: Minimal Cart action (+ mobile menu trigger on small screens) */}
        <div className="flex shrink-0 items-center gap-5">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${totalItems} items`}
            className="group relative flex min-h-[40px] shrink-0 items-center whitespace-nowrap py-1 text-[11px] uppercase tracking-[0.22em] text-[#3B2F2F] transition-colors duration-200 hover:text-[#2C221E]"
          >
            <span>
              Cart (<span className="tabular-nums">{totalItems}</span>)
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-1.5 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#3B2F2F] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
            />
          </button>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open menu"
            className="flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-[11px] uppercase tracking-[0.22em] text-[#3B2F2F] md:hidden"
          >
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}
