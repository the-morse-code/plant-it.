import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import {
  EASE_ORGANIC,
  type BotanicalProduct,
  type ProductVariant,
} from "../data/catalog";
import { BotanicalImage } from "./BotanicalImage";

interface QuickViewModalProps {
  product: BotanicalProduct | null;
  onClose: () => void;
  onAddToCart: (product: BotanicalProduct, variant: ProductVariant) => void;
  onOpenCart: () => void;
}

export function QuickViewModal({
  product,
  onClose,
  onAddToCart,
  onOpenCart,
}: QuickViewModalProps) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedVariantIdx(0);
    setJustAdded(false);
  }, [product?.id]);

  const activeVariant =
    product?.variants[selectedVariantIdx] ?? product?.variants[0];
  const displayPrice = product
    ? product.price + (activeVariant?.priceDelta ?? 0)
    : 0;

  const handleAdd = () => {
    if (!product || !activeVariant) return;
    onAddToCart(product, activeVariant);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_ORGANIC }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C221E]/45 p-4 backdrop-blur-sm md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.5, ease: EASE_ORGANIC }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-view-title"
            className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-[#3B2F2F]/20 bg-[#F4F0E6] md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-[#F4F0E6]/85 text-[#2C221E] backdrop-blur-sm transition-opacity duration-200 hover:opacity-65"
            >
              <X className="h-4 w-4 stroke-[1.35]" />
            </button>

            {/* Specimen Frame */}
            <div className="border-b border-[#3B2F2F]/15 bg-[#ECE6D8] p-4 md:border-b-0 md:border-r md:p-5">
              <div className="aspect-[3/4] w-full overflow-hidden md:h-full">
                <BotanicalImage
                  src={product.image}
                  alt={product.imageAlt}
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            {/* Contiguous Purchase Module */}
            <div className="flex flex-col justify-between p-7 md:p-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A6B63]">
                  No. {product.number} · {product.category}
                </p>

                <h3
                  id="quick-view-title"
                  className="mt-3 font-serif text-4xl font-light tracking-[-0.02em] text-[#2C221E]"
                >
                  {product.name}
                </h3>
                <p className="mt-1 font-serif text-base italic text-[#7A6B63]">
                  {product.latin}
                </p>

                <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#3B2F2F]/15 pb-5">
                  <span className="font-serif text-3xl font-light tabular-nums text-[#2C221E]">
                    ${displayPrice}
                  </span>
                  <span className="text-[11px] tracking-[0.06em] text-[#6B7B65]">
                    {product.availability}
                  </span>
                </div>

                <p className="mt-5 text-[14px] font-light leading-relaxed text-[#7A6B63]">
                  {product.description}
                </p>

                {/* Variant Selection */}
                {product.variants.length > 0 && (
                  <div className="mt-6">
                    <p className="mb-2.5 text-[11px] uppercase tracking-[0.18em] text-[#7A6B63]">
                      Option
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((variant, idx) => {
                        const isSelected = idx === selectedVariantIdx;
                        return (
                          <button
                            key={variant.label}
                            type="button"
                            onClick={() => setSelectedVariantIdx(idx)}
                            className={`min-h-[40px] border px-4 py-2 text-[12px] tracking-[0.04em] transition-colors duration-200 ${
                              isSelected
                                ? "border-[#2C221E] bg-[#2C221E] text-[#F4F0E6]"
                                : "border-[#3B2F2F]/20 bg-transparent text-[#3B2F2F] hover:border-[#2C221E]"
                            }`}
                          >
                            {variant.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Care Specifications */}
                <dl className="mt-7 divide-y divide-[#3B2F2F]/15 border-y border-[#3B2F2F]/15 text-[12px]">
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="uppercase tracking-[0.16em] text-[#7A6B63]">
                      Scale
                    </dt>
                    <dd className="text-right tabular-nums text-[#2C221E]">
                      {product.height}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="uppercase tracking-[0.16em] text-[#7A6B63]">
                      Light
                    </dt>
                    <dd className="text-right text-[#2C221E]">
                      {product.light}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="uppercase tracking-[0.16em] text-[#7A6B63]">
                      Water
                    </dt>
                    <dd className="text-right text-[#2C221E]">
                      {product.water}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="uppercase tracking-[0.16em] text-[#7A6B63]">
                      Vessel
                    </dt>
                    <dd className="text-right text-[#2C221E]">
                      {product.vessel}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#2C221E] bg-[#2C221E] px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-[#F4F0E6] transition-colors duration-200 hover:bg-transparent hover:text-[#2C221E]"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5 stroke-[1.75]" />
                      <span>Added to cart</span>
                    </>
                  ) : (
                    <span>Add to cart — ${displayPrice}</span>
                  )}
                </button>

                {justAdded && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenCart();
                    }}
                    className="min-h-[40px] text-[11px] uppercase tracking-[0.2em] text-[#7A6B63] underline underline-offset-4 transition-colors duration-200 hover:text-[#2C221E]"
                  >
                    View cart
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
