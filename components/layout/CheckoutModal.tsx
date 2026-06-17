"use client";

import React, { useState } from "react";
import { useCartStore } from "@/store/cart";
import { X, CheckCircle, CreditCard, MapPin, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatCurrency } from "@/lib/utils";

export default function CheckoutModal() {
  const { isCheckoutOpen, setCheckoutOpen, items, clearCart } = useCartStore();
  const [step, setStep] = useState(1); // Steps: 1 = Address, 2 = Payment, 3 = Success

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zipCode: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.address) return;
    setStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.cardNumber || !formData.cardExpiry) return;
    setStep(3);
  };

  const handleComplete = () => {
    clearCart();
    setCheckoutOpen(false);
    // Reset steps after closing
    setTimeout(() => {
      setStep(1);
      setFormData({
        name: "",
        email: "",
        address: "",
        city: "",
        zipCode: "",
        cardNumber: "",
        cardExpiry: "",
        cardCvv: ""
      });
    }, 500);
  };

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const total = subtotal + (subtotal >= 150 ? 0 : 15);
  const orderNumber = `RM-${Math.floor(100000 + Math.random() * 900000)}`;

  if (!isCheckoutOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          onClick={() => setCheckoutOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
          className="relative w-full max-w-2xl bg-white dark:bg-forest-950 border border-forest-100 dark:border-forest-900 rounded-[2rem] shadow-2xl p-6 md:p-8 z-10 flex flex-col md:flex-row gap-8 overflow-hidden select-text"
        >
          {/* Close button */}
          <button
            onClick={() => setCheckoutOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full border border-forest-100 dark:border-forest-900 hover:bg-forest-50 dark:hover:bg-forest-900 text-forest-900 dark:text-forest-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left panel: Form Content */}
          <div className="flex-1 space-y-6">
            {/* Step Indicators */}
            {step < 3 && (
              <div className="flex items-center gap-3">
                <div className={`flex items-center gap-1.5 text-xs font-black tracking-widest uppercase ${step === 1 ? "text-gold-550" : "text-forest-450"}`}>
                  <span className="w-5 h-5 rounded-full bg-forest-50 dark:bg-forest-900 border border-current flex items-center justify-center text-[10px]">1</span>
                  <span>Shipping</span>
                </div>
                <div className="w-8 h-[2px] bg-forest-100 dark:bg-forest-900" />
                <div className={`flex items-center gap-1.5 text-xs font-black tracking-widest uppercase ${step === 2 ? "text-gold-550" : "text-forest-450"}`}>
                  <span className="w-5 h-5 rounded-full bg-forest-50 dark:bg-forest-900 border border-current flex items-center justify-center text-[10px]">2</span>
                  <span>Payment</span>
                </div>
              </div>
            )}

            {/* STEP 1: Shipping Form */}
            {step === 1 && (
              <form onSubmit={handleAddressSubmit} className="space-y-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-black tracking-widest text-forest-900 dark:text-forest-100 uppercase font-serif">Shipping Address</h2>
                  <p className="text-[11px] text-forest-500">Provide shipping address for your linens delivery.</p>
                </div>

                <div className="space-y-3.5 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-forest-450">Full Name</label>
                    <input
                      required
                      type="text"
                      name="name"
                      placeholder="Alexander Royal"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-forest-100 dark:border-forest-900 bg-forest-50/20 dark:bg-forest-950 rounded-xl text-xs text-forest-900 dark:text-forest-100 placeholder-forest-400 focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-forest-450">Email Address</label>
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="alexander@royalmeaning.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-forest-100 dark:border-forest-900 bg-forest-50/20 dark:bg-forest-950 rounded-xl text-xs text-forest-900 dark:text-forest-100 placeholder-forest-400 focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-forest-450">Delivery Address</label>
                    <input
                      required
                      type="text"
                      name="address"
                      placeholder="74 The Linen Forest Ave"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-forest-100 dark:border-forest-900 bg-forest-50/20 dark:bg-forest-950 rounded-xl text-xs text-forest-900 dark:text-forest-100 placeholder-forest-400 focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-wider text-forest-450">City</label>
                      <input
                        required
                        type="text"
                        name="city"
                        placeholder="Boston"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-forest-100 dark:border-forest-900 bg-forest-50/20 dark:bg-forest-950 rounded-xl text-xs text-forest-900 dark:text-forest-100 placeholder-forest-400 focus:outline-none focus:border-gold-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-wider text-forest-450">ZIP Code</label>
                      <input
                        required
                        type="text"
                        name="zipCode"
                        placeholder="02108"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-forest-100 dark:border-forest-900 bg-forest-50/20 dark:bg-forest-950 rounded-xl text-xs text-forest-900 dark:text-forest-100 placeholder-forest-400 focus:outline-none focus:border-gold-400"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 mt-4 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-gold-400 dark:hover:bg-gold-550 text-white dark:text-forest-950 font-black uppercase text-xs tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  Proceed to Payment
                </button>
              </form>
            )}

            {/* STEP 2: Payment Details */}
            {step === 2 && (
              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-black tracking-widest text-forest-900 dark:text-forest-100 uppercase font-serif">Card Details</h2>
                  <p className="text-[11px] text-forest-500">Provide credit card details to complete your order transaction.</p>
                </div>

                <div className="space-y-3.5 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-forest-450">Cardholder Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Alexander Royal"
                      defaultValue={formData.name}
                      className="w-full px-4 py-3 border border-forest-100 dark:border-forest-900 bg-forest-50/20 dark:bg-forest-950 rounded-xl text-xs text-forest-900 dark:text-forest-100 placeholder-forest-400 focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-forest-450">Card Number</label>
                    <input
                      required
                      type="text"
                      name="cardNumber"
                      placeholder="4111 2222 3333 4444"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-forest-100 dark:border-forest-900 bg-forest-50/20 dark:bg-forest-950 rounded-xl text-xs text-forest-900 dark:text-forest-100 placeholder-forest-400 focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-wider text-forest-450">Expiry Date</label>
                      <input
                        required
                        type="text"
                        name="cardExpiry"
                        placeholder="MM / YY"
                        value={formData.cardExpiry}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-forest-100 dark:border-forest-900 bg-forest-50/20 dark:bg-forest-950 rounded-xl text-xs text-forest-900 dark:text-forest-100 placeholder-forest-400 focus:outline-none focus:border-gold-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-wider text-forest-450">CVV Code</label>
                      <input
                        required
                        type="password"
                        name="cardCvv"
                        placeholder="•••"
                        value={formData.cardCvv}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-forest-100 dark:border-forest-900 bg-forest-50/20 dark:bg-forest-950 rounded-xl text-xs text-forest-900 dark:text-forest-100 placeholder-forest-400 focus:outline-none focus:border-gold-400"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-3.5 rounded-xl border border-forest-200 dark:border-forest-850 text-xs font-black uppercase tracking-widest text-forest-750 dark:text-forest-200 hover:bg-forest-50 dark:hover:bg-forest-900 transition-colors cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-[2] py-3.5 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-gold-400 dark:hover:bg-gold-550 text-white dark:text-forest-950 font-black uppercase text-xs tracking-[0.2em] transition-all cursor-pointer shadow-lg shadow-forest-900/10"
                  >
                    Pay {formatCurrency(total)}
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: Order Success Animation */}
            {step === 3 && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-6 space-y-5 flex flex-col items-center justify-center"
              >
                <CheckCircle className="w-16 h-16 text-gold-550 animate-bounce" />
                <div className="space-y-1.5">
                  <h2 className="text-xl font-black tracking-widest text-forest-900 dark:text-forest-100 uppercase font-serif">Order Confirmed</h2>
                  <p className="text-[11px] text-forest-500">Thank you for shopping at Royal Meaning storefront.</p>
                </div>

                <div className="p-4 bg-forest-50/80 dark:bg-forest-900/35 border border-forest-100/50 dark:border-forest-900/50 rounded-2xl w-full text-xs font-bold text-forest-750 dark:text-forest-300 space-y-1 select-text">
                  <div className="flex justify-between">
                    <span>Order Reference:</span>
                    <span className="font-black text-forest-900 dark:text-forest-100">{orderNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Option:</span>
                    <span>Standard Express</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipment Address:</span>
                    <span>{formData.address}, {formData.city}</span>
                  </div>
                </div>

                <button
                  onClick={handleComplete}
                  className="px-8 py-3.5 w-full rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-gold-400 dark:hover:bg-gold-550 text-white dark:text-forest-950 font-black uppercase text-xs tracking-[0.15em] transition-all cursor-pointer"
                >
                  Continue Browsing
                </button>
              </motion.div>
            )}
          </div>

          {/* Right panel: Summary Preview (Only visible in step 1 & 2) */}
          {step < 3 && (
            <div className="w-full md:w-56 border-t md:border-t-0 md:border-l border-forest-100 dark:border-forest-900 pt-6 md:pt-0 md:pl-6 space-y-4">
              <div className="flex items-center gap-1.5 border-b border-forest-100 dark:border-forest-900 pb-3">
                <ShoppingBag className="w-4 h-4 text-forest-600 dark:text-gold-400" />
                <h4 className="text-[10px] font-black uppercase tracking-wider text-forest-900 dark:text-forest-100">Bag Summary</h4>
              </div>

              <div className="max-h-40 overflow-y-auto space-y-3 pr-1">
                {items.map(item => (
                  <div key={item.product.id} className="flex justify-between items-start text-[10px] font-bold text-forest-750 dark:text-forest-300">
                    <span className="line-clamp-1 flex-1 pr-2">{item.product.name} ({item.quantity})</span>
                    <span>{formatCurrency(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-forest-100 dark:border-forest-900 pt-3.5 space-y-2 text-[10px] font-bold text-forest-700 dark:text-forest-300">
                <div className="flex justify-between">
                  <span>Bag Subtotal:</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span>{subtotal >= 150 ? "FREE" : "$15.00"}</span>
                </div>
                <div className="flex justify-between text-xs font-black text-forest-900 dark:text-forest-100 pt-1.5">
                  <span>Grand Total:</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
