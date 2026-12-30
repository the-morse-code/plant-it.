import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import {
  EASE_ORGANIC,
  type BotanicalProduct,
  type JournalEntry,
  type ProductVariant,
} from "./data/catalog";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MarqueeStrip } from "./components/MarqueeStrip";
import { CollectionSection } from "./components/CollectionSection";
import { PhilosophySection } from "./components/PhilosophySection";
import { JournalSection } from "./components/JournalSection";
import { Footer } from "./components/Footer";
import { QuickViewModal } from "./components/QuickViewModal";
import { CartDrawer, type CartItem } from "./components/CartDrawer";
import { JournalModal } from "./components/JournalModal";
import { MobileMenu } from "./components/MobileMenu";

const CART_STORAGE_KEY = "plant_it_cart_v1";

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] =
    useState<BotanicalProduct | null>(null);
  const [selectedJournal, setSelectedJournal] = useState<JournalEntry | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    restDelta: 0.001,
  });

  // Persist cart locally
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  // Body scroll lock & Escape dismissal for overlays
  useEffect(() => {
    const hasOverlay =
      isCartOpen || isMobileMenuOpen || selectedProduct || selectedJournal;
    document.body.style.overflow = hasOverlay ? "hidden" : "";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsMobileMenuOpen(false);
        setSelectedProduct(null);
        setSelectedJournal(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, isMobileMenuOpen, selectedProduct, selectedJournal]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const addToCart = (product: BotanicalProduct, variant: ProductVariant) => {
    const key = `${product.id}::${variant.label}`;
    const unitPrice = product.price + variant.priceDelta;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          latin: product.latin,
          variantLabel: variant.label,
          price: unitPrice,
          image: product.image,
          imageAlt: product.imageAlt,
          quantity: 1,
        },
      ];
    });

    showToast(`Added ${product.name} to cart`);
  };

  const handleQuickAdd = (product: BotanicalProduct) => {
    const defaultVariant = product.variants[0];
    if (defaultVariant) {
      addToCart(product, defaultVariant);
    }
  };

  const updateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F4F0E6] text-[#3B2F2F] selection:bg-[#6B7B65]/20 selection:text-[#2C221E]">
        {/* Barely-there paper grain overlay across entire viewport */}
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none fixed inset-0 z-50 opacity-[0.045] mix-blend-multiply"
        />

        {/* Hairline scroll progress line in soil brown */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScaleX }}
          className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#3B2F2F]"
        />

        <Header
          totalItems={totalItems}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <main>
          <Hero />
          <MarqueeStrip />
          <CollectionSection
            onSelectProduct={setSelectedProduct}
            onQuickAdd={handleQuickAdd}
          />
          <PhilosophySection />
          <JournalSection onSelectEntry={setSelectedJournal} />
        </main>

        <Footer />

        <QuickViewModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <CartDrawer
          isOpen={isCartOpen}
          items={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeItem}
          onClearCart={clearCart}
        />

        <JournalModal
          entry={selectedJournal}
          onClose={() => setSelectedJournal(null)}
        />

        <MobileMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        {/* Quiet feedback toast on quick add */}
        <AnimatePresence>
          {toastMessage && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35, ease: EASE_ORGANIC }}
              onClick={() => {
                setToastMessage(null);
                setIsCartOpen(true);
              }}
              aria-live="polite"
              className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap border border-[#2C221E] bg-[#2C221E] px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#F4F0E6] transition-opacity hover:opacity-90"
            >
              {toastMessage} · View cart
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
