import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, X } from "lucide-react";
import { EASE_ORGANIC } from "../data/catalog";
import { BotanicalImage } from "./BotanicalImage";

export interface CartItem {
  key: string;
  id: string;
  name: string;
  latin: string;
  variantLabel: string;
  price: number;
  image: string;
  imageAlt: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type DrawerStep = "cart" | "checkout" | "confirmed";

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>("cart");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [address, setAddress] = useState("");
  const [orderRef, setOrderRef] = useState("");
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  useEffect(() => {
    if (!isOpen && step === "confirmed") {
      setStep("cart");
    }
    if (isOpen && items.length === 0 && step === "checkout") {
      setStep("cart");
    }
  }, [isOpen, items.length, step]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal >= 200 || subtotal === 0 ? 0 : 18;
  const total = subtotal + shipping;

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = 1040 + Math.floor(Math.random() * 890);
    setOrderRef(`PI-${randomNum}`);
    setConfirmedTotal(total);
    onClearCart();
    setCustomerName("");
    setCustomerEmail("");
    setAddress("");
    setStep("confirmed");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_ORGANIC }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#2C221E]/35 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: EASE_ORGANIC }}
            aria-label="Shopping cart"
            className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-md flex-col justify-between border-l border-[#3B2F2F]/15 bg-[#F4F0E6]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#3B2F2F]/15 px-7 py-6 md:px-9">
              <h2 className="font-serif text-2xl font-light text-[#2C221E]">
                {step === "checkout"
                  ? "Delivery details"
                  : step === "confirmed"
                    ? "Order received"
                    : `Cart (${totalItems})`}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="flex h-10 w-10 items-center justify-center text-[#7A6B63] transition-colors duration-200 hover:text-[#2C221E]"
              >
                <X className="h-4 w-4 stroke-[1.35]" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-7 py-6 md:px-9">
              {step === "confirmed" ? (
                <div className="py-12">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center border border-[#6B7B65]/50 text-[#6B7B65]">
                    <Check className="h-5 w-5 stroke-[1.5]" />
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A6B63]">
                    Reference · <span className="tabular-nums">{orderRef}</span>
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-light leading-snug text-[#2C221E]">
                    Thank you for cultivating with{" "}
                    <span className="italic">plant it.</span>
                  </h3>
                  <p className="mt-4 text-[14px] font-light leading-relaxed text-[#7A6B63]">
                    Your reservation request has been recorded. Our studio will
                    confirm your acclimated specimen and hand-packed delivery
                    window shortly.
                  </p>
                  <div className="mt-7 flex items-baseline justify-between border-y border-[#3B2F2F]/15 py-4 text-[13px]">
                    <span className="uppercase tracking-[0.16em] text-[#7A6B63]">
                      Total reserved
                    </span>
                    <span className="font-serif text-2xl font-light tabular-nums text-[#2C221E]">
                      ${confirmedTotal}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStep("cart");
                      onClose();
                    }}
                    className="mt-8 min-h-[46px] w-full border border-[#2C221E] px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-[#2C221E] transition-colors duration-200 hover:bg-[#2C221E] hover:text-[#F4F0E6]"
                  >
                    Continue exploring
                  </button>
                </div>
              ) : step === "checkout" ? (
                <form
                  id="studio-checkout-form"
                  onSubmit={handleConfirmOrder}
                  className="space-y-6 py-2"
                >
                  <p className="text-[13px] font-light leading-relaxed text-[#7A6B63]">
                    Specimens are packed in biodegradable wood wool and shipped
                    from our shade house each Tuesday and Thursday.
                  </p>

                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#7A6B63]"
                    >
                      Full name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Clara Lindholm"
                      className="w-full border-b border-[#3B2F2F]/25 bg-transparent py-2.5 text-[14px] text-[#2C221E] placeholder:text-[#7A6B63]/60 focus:border-[#2C221E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#7A6B63]"
                    >
                      Email address
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="clara@example.com"
                      className="w-full border-b border-[#3B2F2F]/25 bg-transparent py-2.5 text-[14px] text-[#2C221E] placeholder:text-[#7A6B63]/60 focus:border-[#2C221E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="mb-1.5 block text-[11px] uppercase tracking-[0.18em] text-[#7A6B63]"
                    >
                      Delivery address
                    </label>
                    <textarea
                      id="checkout-address"
                      required
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street, apartment, city, postal code"
                      className="w-full resize-none border-b border-[#3B2F2F]/25 bg-transparent py-2.5 text-[14px] text-[#2C221E] placeholder:text-[#7A6B63]/60 focus:border-[#2C221E] focus:outline-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep("cart")}
                    className="text-[11px] uppercase tracking-[0.2em] text-[#7A6B63] underline underline-offset-4 hover:text-[#2C221E]"
                  >
                    Back to cart
                  </button>
                </form>
              ) : items.length === 0 ? (
                <div className="py-24 text-center">
                  <p className="font-serif text-2xl font-light italic text-[#7A6B63]">
                    Your cart is quiet.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      document
                        .getElementById("collection")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-6 border-b border-[#2C221E] pb-1 text-[11px] uppercase tracking-[0.22em] text-[#2C221E]"
                  >
                    Browse specimens
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#3B2F2F]/15">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-4 py-5">
                      <div className="h-24 w-20 shrink-0 overflow-hidden border border-[#3B2F2F]/15 bg-[#ECE6D8]">
                        <BotanicalImage
                          src={item.image}
                          alt={item.imageAlt}
                          loading="eager"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-serif text-xl font-normal leading-tight text-[#2C221E]">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 text-[12px] text-[#7A6B63]">
                              {item.variantLabel}
                            </p>
                          </div>
                          <span className="shrink-0 text-[14px] font-light tabular-nums text-[#2C221E]">
                            ${item.price * item.quantity}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center border border-[#3B2F2F]/20">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="flex h-8 w-8 items-center justify-center text-[#3B2F2F] transition-colors hover:bg-[#3B2F2F]/5"
                            >
                              <Minus className="h-3 w-3 stroke-[1.5]" />
                            </button>
                            <span className="w-7 text-center text-[12px] tabular-nums text-[#2C221E]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="flex h-8 w-8 items-center justify-center text-[#3B2F2F] transition-colors hover:bg-[#3B2F2F]/5"
                            >
                              <Plus className="h-3 w-3 stroke-[1.5]" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            className="text-[11px] uppercase tracking-[0.16em] text-[#7A6B63] transition-colors hover:text-[#2C221E]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer totals & CTA */}
            {items.length > 0 && step !== "confirmed" && (
              <div className="border-t border-[#3B2F2F]/15 bg-[#F4F0E6] px-7 py-6 md:px-9">
                <div className="space-y-2 text-[13px]">
                  <div className="flex justify-between text-[#7A6B63]">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {shipping === 0 ? "Complimentary" : `$${shipping}`}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between pt-1">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#7A6B63]">
                      Total
                    </span>
                    <span className="font-serif text-3xl font-light tabular-nums text-[#2C221E]">
                      ${total}
                    </span>
                  </div>
                </div>

                {subtotal < 200 && (
                  <p className="mt-2 text-[12px] font-light text-[#7A6B63]">
                    Add ${200 - subtotal} more for complimentary wood-wool
                    delivery.
                  </p>
                )}

                {step === "cart" ? (
                  <button
                    type="button"
                    onClick={() => setStep("checkout")}
                    className="mt-5 min-h-[48px] w-full border border-[#2C221E] bg-[#2C221E] px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-[#F4F0E6] transition-colors duration-200 hover:bg-transparent hover:text-[#2C221E]"
                  >
                    Checkout
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="studio-checkout-form"
                    className="mt-5 min-h-[48px] w-full border border-[#2C221E] bg-[#2C221E] px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-[#F4F0E6] transition-colors duration-200 hover:bg-transparent hover:text-[#2C221E]"
                  >
                    Confirm reservation — ${total}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
