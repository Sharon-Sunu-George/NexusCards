"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Check,
  CreditCard,
  LoaderCircle,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

type PaymentMethod = "upi" | "card" | "bank";

const UPI_APPS = ["GPay", "PhonePe", "Paytm", "CRED"];
const DEMO_BANKS = [
  "HDFC Corporate Banking",
  "ICICI Business Direct",
  "Axis Bank Commercial",
  "SBI Corporate",
];

const formatCardNumber = (raw: string) => {
  const digits = raw.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
};

const detectCardNetwork = (raw: string) => {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("4")) return "VISA";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "MASTERCARD";
  if (/^3[47]/.test(digits)) return "AMEX";
  if (/^(60|65|81|82)/.test(digits)) return "RUPAY";
  return null;
};

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, clearCart } = useStore();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [upiId, setUpiId] = useState("alex@okaxis");
  const [selectedUpiApp, setSelectedUpiApp] = useState("GPay");
  const [upiVerified, setUpiVerified] = useState(false);

  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [cardExpiry, setCardExpiry] = useState("08/28");
  const [cardCvv, setCardCvv] = useState("•••");
  const [selectedBank, setSelectedBank] = useState(DEMO_BANKS[0]);

  const [processing, setProcessing] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderSnapshot, setOrderSnapshot] = useState<{
    orderNumber: string;
    items: typeof cart;
    subtotal: number;
    methodLabel: string;
    customerName: string;
    customerEmail: string;
    shippingAddress: string;
  } | null>(null);

  const handleAutoFill = () => {
    setFullName("Alex Mercer");
    setEmail("alex.mercer@northline.studio");
    setPhone("+1 (415) 555-0194");
    setAddress("420 Sutter Street, Suite 600, San Francisco, CA");
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || processing) return;

    const methodLabel =
      paymentMethod === "upi"
        ? `UPI (${selectedUpiApp} · ${upiId || "alex@okaxis"})`
        : paymentMethod === "card"
        ? `Card (${cardNumber.slice(-4) || "4242"})`
        : `Corporate Transfer (${selectedBank})`;

    setOrderSnapshot({
      orderNumber: "#NX-8492",
      items: [...cart],
      subtotal: cartSubtotal,
      methodLabel,
      customerName: fullName || "Alex Mercer",
      customerEmail: email || "alex.mercer@northline.studio",
      shippingAddress:
        address || "420 Sutter Street, Suite 600, San Francisco, CA",
    });

    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setOrderConfirmed(true);
    }, 1200);
  };

  const handleReturnToStore = () => {
    clearCart();
    router.push("/");
  };

  if (orderConfirmed && orderSnapshot) {
    return (
      <div className="min-h-screen bg-[#F9F7F2] text-[#1E1D1B]">
        <header className="border-b border-[#1E1D1B]/10 bg-[#F9F7F2]">
          <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-6 sm:px-8">
            <Link href="/" className="flex items-center select-none">
              <span className="text-lg font-bold tracking-[0.16em] text-[#1E1D1B]">
                NEXUS
              </span>
              <span className="ml-1 text-lg font-light tracking-[0.22em] text-[#736E66]">
                CARDS
              </span>
              <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-[#B8502D]" />
            </Link>
            <span className="rounded-full border border-[#1E1D1B]/12 bg-[#EFECE6] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#736E66]">
              CLIENT PROTOTYPE · SIMULATED CHECKOUT
            </span>
          </div>
        </header>

        <main className="mx-auto max-w-xl px-6 py-14 sm:px-8">
          <div className="overflow-hidden rounded-nx-lg border border-[#1E1D1B]/12 bg-[#F9F7F2] shadow-nx-md">
            {/* Top Studio Receipt Header */}
            <div className="border-b border-dashed border-[#1E1D1B]/18 bg-[#EFECE6] px-6 py-6 sm:px-8">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#B8502D]">
                  Studio Printed Receipt
                </span>
                <span className="rounded-full border border-[#1E1D1B]/12 bg-[#F9F7F2] px-2.5 py-0.5 font-mono text-[10px] text-[#1E1D1B]">
                  {orderSnapshot.orderNumber}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B8502D] text-white">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <h1 className="nx-display text-xl font-medium text-[#1E1D1B] sm:text-2xl">
                    Thank you, {orderSnapshot.customerName}.
                  </h1>
                  <p className="font-mono text-[11px] text-[#736E66]">
                    {orderSnapshot.customerEmail}
                  </p>
                </div>
              </div>
            </div>

            {/* Receipt Body */}
            <div className="px-6 py-6 sm:px-8">
              <div className="grid grid-cols-1 gap-4 rounded-nx border border-[#1E1D1B]/10 bg-white p-4 text-xs sm:grid-cols-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#736E66]">
                    Delivery To
                  </div>
                  <div className="mt-1 font-medium text-[#1E1D1B]">
                    {orderSnapshot.customerName}
                  </div>
                  <div className="mt-0.5 text-[#3B3834]">
                    {orderSnapshot.shippingAddress}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#736E66]">
                    Payment Method
                  </div>
                  <div className="mt-1 inline-flex items-center rounded-full border border-[#1E1D1B]/12 bg-[#EFECE6] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1E1D1B]">
                    {orderSnapshot.methodLabel}
                  </div>
                </div>
              </div>

              <div className="mt-6 divide-y divide-dashed divide-[#1E1D1B]/15 border-t border-dashed border-[#1E1D1B]/18">
                {orderSnapshot.items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.finish}`}
                    className="flex items-center justify-between py-3.5 text-sm"
                  >
                    <div>
                      <div className="font-medium text-[#1E1D1B]">
                        {item.product.name} × {item.quantity}
                      </div>
                      <div className="font-mono text-[11px] text-[#736E66]">
                        Finish: {item.finish}
                      </div>
                    </div>
                    <span className="font-mono font-medium tabular-nums text-[#1E1D1B]">
                      ${item.product.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-2 flex items-center justify-between border-t border-dashed border-[#1E1D1B]/18 pt-4 text-base font-medium text-[#1E1D1B]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#736E66]">
                  Total Paid
                </span>
                <span className="font-mono tabular-nums">
                  ${orderSnapshot.subtotal} USD
                </span>
              </div>

              <button
                type="button"
              onClick={handleReturnToStore}
              className="nx-btn nx-btn-primary mt-8 w-full py-3.5 hover:border-[#B8502D] hover:bg-[#B8502D]"
            >
                Return to Storefront
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#1E1D1B]">
      {/* Header */}
      <header className="border-b border-[#1E1D1B]/10 bg-[#F9F7F2]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6 sm:px-8 lg:px-12">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center select-none">
              <span className="text-lg font-bold tracking-[0.16em] text-[#1E1D1B]">
                NEXUS
              </span>
              <span className="ml-1 text-lg font-light tracking-[0.22em] text-[#736E66]">
                CARDS
              </span>
              <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-[#B8502D]" />
            </Link>
            <Link
              href="/cards"
              className="hidden items-center gap-1.5 text-xs font-medium text-[#736E66] transition-colors hover:text-[#1E1D1B] sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Store</span>
            </Link>
          </div>

          <span className="rounded-full border border-[#1E1D1B]/12 bg-[#EFECE6] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#736E66]">
            CLIENT PROTOTYPE · SIMULATED CHECKOUT
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
        {cart.length === 0 ? (
          <div className="mx-auto max-w-md rounded-nx-lg border border-[#1E1D1B]/10 bg-white p-10 text-center">
            <h1 className="nx-display text-2xl font-medium text-[#1E1D1B]">
              Your bag is empty
            </h1>
            <p className="mt-2 text-sm text-[#736E66]">
              Add a business card or NFC tag to preview the simulated checkout
              flow.
            </p>
            <Link
              href="/cards"
              className="nx-btn nx-btn-primary mt-6 inline-flex px-6 py-3 hover:border-[#B8502D] hover:bg-[#B8502D]"
            >
              Browse Cards
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handlePlaceOrder}
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left Column: Shipping & Payment */}
            <div className="space-y-8 lg:col-span-7">
              {/* Shipping Details */}
              <section className="rounded-nx-lg border border-[#1E1D1B]/10 bg-white p-6 sm:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#B8502D]">
                      01 / Delivery
                    </p>
                    <h2 className="mt-1 text-xl font-medium text-[#1E1D1B]">
                      Shipping Details
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleAutoFill}
                    className="rounded-full border border-[#1E1D1B]/15 bg-[#EFECE6] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#1E1D1B] transition-colors hover:border-[#B8502D] hover:text-[#B8502D]"
                  >
                    Auto-Fill Demo Details
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-[#1E1D1B]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="nx-input w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#1E1D1B]">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex.mercer@northline.studio"
                      className="nx-input w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#1E1D1B]">
                      Phone
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (415) 555-0194"
                      className="nx-input w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-[#1E1D1B]">
                      Shipping Address
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="420 Sutter Street, Suite 600, San Francisco, CA"
                      className="nx-input w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </section>

              {/* Payment Method Selector */}
              <section className="rounded-nx-lg border border-[#1E1D1B]/10 bg-white p-6 sm:p-8">
                <div className="mb-6">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#B8502D]">
                    02 / Payment
                  </p>
                  <h2 className="mt-1 text-xl font-medium text-[#1E1D1B]">
                    Payment Method
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { id: "upi" as const, label: "UPI", icon: Smartphone },
                    { id: "card" as const, label: "Card", icon: CreditCard },
                    { id: "bank" as const, label: "Bank Transfer", icon: Building2 },
                  ].map((option) => {
                    const Icon = option.icon;
                    const active = paymentMethod === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setPaymentMethod(option.id)}
                        className={`flex items-center gap-2.5 rounded-nx border p-3.5 text-left text-xs font-medium transition-all ${
                          active
                            ? "border-[#B8502D] bg-[#EFECE6] text-[#1E1D1B] ring-1 ring-[#B8502D]"
                            : "border-[#1E1D1B]/12 bg-[#F9F7F2] text-[#736E66] hover:border-[#1E1D1B]/30"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 ${
                            active ? "text-[#B8502D]" : "text-[#736E66]"
                          }`}
                        />
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* UPI Panel */}
                {paymentMethod === "upi" && (
                  <div className="mt-6 grid grid-cols-1 gap-6 rounded-nx border border-[#1E1D1B]/10 bg-[#EFECE6] p-5 sm:grid-cols-12 sm:items-center">
                    <div className="flex flex-col items-center justify-center rounded-nx border border-[#1E1D1B]/10 bg-[#F9F7F2] p-4 sm:col-span-5">
                      {/* Custom Prototype SVG QR */}
                      <svg
                        viewBox="0 0 100 100"
                        className="h-28 w-28 text-[#1E1D1B]"
                        fill="currentColor"
                        aria-label="Prototype UPI QR Code"
                      >
                        <path d="M10 10h26v26H10V10zm6 6v14h14V16H16zm48-6h26v26H64V10zm6 6v14h14V16H70zM10 64h26v26H10V64zm6 6v14h14V70H16zm28-54h8v8h-8v-8zm0 14h8v14h-8V30zm-14 14h14v8H30v-8zm28 0h14v8H58v-8zm-14 14h8v8h-8v-8zm14 8h8v16h-8V66zm14-8h14v8H72v-8zm0 16h14v14H72V74zm-28 8h14v8H44v-8z" />
                      </svg>
                      <span className="mt-2 font-mono text-[10px] uppercase tracking-wider text-[#736E66]">
                        Scan with any UPI app
                      </span>
                    </div>

                    <div className="space-y-4 sm:col-span-7">
                      <div>
                        <span className="mb-2 block text-xs font-medium text-[#1E1D1B]">
                          Quick-select App
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {UPI_APPS.map((app) => (
                            <button
                              key={app}
                              type="button"
                              onClick={() => setSelectedUpiApp(app)}
                              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                                selectedUpiApp === app
                                  ? "border-[#B8502D] bg-[#B8502D] text-white"
                                  : "border-[#1E1D1B]/15 bg-[#F9F7F2] text-[#1E1D1B]"
                              }`}
                            >
                              {app}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-[#1E1D1B]">
                          UPI ID
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => {
                              setUpiId(e.target.value);
                              setUpiVerified(false);
                            }}
                            placeholder="alex@okaxis"
                            className="nx-input flex-1 px-3 py-2 font-mono text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => setUpiVerified(true)}
                            className="rounded-nx-sm border border-[#1E1D1B] bg-[#1E1D1B] px-3 py-2 text-xs font-medium text-[#F9F7F2] transition-colors hover:border-[#B8502D] hover:bg-[#B8502D]"
                          >
                            {upiVerified ? "Verified ✓" : "Verify UPI ID"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Card Panel */}
                {paymentMethod === "card" && (
                  <div className="mt-6 grid grid-cols-1 gap-4 rounded-nx border border-[#1E1D1B]/10 bg-[#EFECE6] p-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <div className="mb-1.5 flex items-center justify-between">
                        <label className="block text-xs font-medium text-[#1E1D1B]">
                          Card Number
                        </label>
                        {detectCardNetwork(cardNumber) && (
                          <span className="rounded-full border border-[#1E1D1B]/15 bg-[#F9F7F2] px-2 py-0.5 font-mono text-[10px] font-medium text-[#1E1D1B]">
                            {detectCardNetwork(cardNumber)}
                          </span>
                        )}
                      </div>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardNumber}
                        onChange={(e) =>
                          setCardNumber(formatCardNumber(e.target.value))
                        }
                        placeholder="4242 4242 4242 4242"
                        className="nx-input w-full px-3.5 py-2.5 font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#1E1D1B]">
                        Expiry
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="nx-input w-full px-3.5 py-2.5 font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#1E1D1B]">
                        CVV
                      </label>
                      <input
                        type="text"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="nx-input w-full px-3.5 py-2.5 font-mono text-sm"
                      />
                    </div>
                  </div>
                )}

                {/* Corporate / Bank Transfer Panel */}
                {paymentMethod === "bank" && (
                  <div className="mt-6 rounded-nx border border-[#1E1D1B]/10 bg-[#EFECE6] p-5">
                    <label className="mb-1.5 block text-xs font-medium text-[#1E1D1B]">
                      Select Corporate Bank
                    </label>
                    <select
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                      className="nx-input w-full px-3.5 py-2.5 text-sm"
                    >
                      {DEMO_BANKS.map((bank) => (
                        <option key={bank} value={bank}>
                          {bank}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </section>
            </div>

            {/* Right Column: Stone Order Summary */}
            <aside className="lg:col-span-5">
              <div className="sticky top-8 rounded-nx-lg border border-[#1E1D1B]/10 bg-[#EFECE6] p-6 sm:p-8">
                <h2 className="text-lg font-medium text-[#1E1D1B]">
                  Order Summary
                </h2>

                <div className="mt-5 divide-y divide-[#1E1D1B]/10 border-t border-[#1E1D1B]/10">
                  {cart.map((item) => (
                    <div
                      key={`${item.product.id}-${item.finish}`}
                      className="flex items-start justify-between gap-4 py-4"
                    >
                      <div>
                        <div className="text-sm font-medium text-[#1E1D1B]">
                          {item.product.name}
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-xs text-[#736E66]">
                          <span>Finish: {item.finish}</span>
                          <span>•</span>
                          <span>Qty: {item.quantity}</span>
                        </div>
                      </div>
                      <span className="font-mono text-sm font-medium tabular-nums text-[#1E1D1B]">
                        ${item.product.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-2 border-t border-[#1E1D1B]/10 pt-4 text-sm">
                  <div className="flex justify-between text-[#736E66]">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums">${cartSubtotal}</span>
                  </div>
                  <div className="flex justify-between text-base font-medium text-[#1E1D1B]">
                    <span>Total</span>
                    <span className="font-mono tabular-nums">
                      ${cartSubtotal} USD
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={processing}
                  className="nx-btn nx-btn-primary mt-6 w-full py-4 text-xs hover:border-[#B8502D] hover:bg-[#B8502D] disabled:opacity-75"
                >
                  {processing ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                      <span>
                        {paymentMethod === "upi"
                          ? "Confirming UPI Payment..."
                          : "Authorizing Order..."}
                      </span>
                    </>
                  ) : (
                    <span>Simulate Payment &amp; Place Order</span>
                  )}
                </button>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#736E66]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#B8502D]" />
                  <span>Simulated client prototype · No real charge</span>
                </div>
              </div>
            </aside>
          </form>
        )}
      </main>
    </div>
  );
}
