"use client";

import { useState, useEffect } from "react";

declare global {
  interface Window {
    FlutterwaveCheckout?: (opts: Record<string, unknown>) => void;
  }
}

const FLW_PUBLIC_KEY = process.env.NEXT_PUBLIC_FLW_PUBLIC_KEY ?? "FLWPUBK_TEST-xxxxx";

export default function CheckoutForm() {
  const [form, setForm] = useState({ name: "", email: "", whatsapp: "" });
  const [loading, setLoading] = useState(false);
  
  // Pricing state
  const [isNigeria, setIsNigeria] = useState<boolean | null>(null);
  const [checkingLocation, setCheckingLocation] = useState(true);

  // Detect location on mount
  useEffect(() => {
    async function detectLocation() {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        setIsNigeria(data.country_code === "NG");
      } catch (error) {
        console.error("Location detection failed", error);
        setIsNigeria(false); // Fallback to USD
      } finally {
        setCheckingLocation(false);
      }
    }
    detectLocation();
  }, []);

  // Determine current price
  const currentPrice = isNigeria === true ? 25000 : 99.99;
  const currentCurrency = isNigeria === true ? "NGN" : "USD";
  const formattedPrice = isNigeria === true ? "₦25,000" : "$99.99";

  function loadScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (window.FlutterwaveCheckout) return resolve();
      const s = document.createElement("script");
      s.src = "https://checkout.flutterwave.com/v3.js";
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Failed to load Flutterwave"));
      document.body.appendChild(s);
    });
  }

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.whatsapp) return;
    if (checkingLocation) return; 

    setLoading(true);
    try {
      await loadScript();
      const txRef = `PDEV-${Date.now()}`;
      
      window.FlutterwaveCheckout?.({
        public_key: FLW_PUBLIC_KEY,
        tx_ref: txRef,
        amount: currentPrice,
        currency: currentCurrency,
        payment_options: isNigeria ? "card, banktransfer, ussd" : "card",
        customer: {
          email: form.email,
          name: form.name,
          phone_number: form.whatsapp,
        },
        customizations: {
          title: "Content Creation Masterclass with PDEV",
          description: "Masterclass seat reservation",
          logo: "/pdev.JPG",
        },
        callback: () => {
          window.location.href = `/thank-you?ref=${txRef}`;
        },
        onclose: () => setLoading(false),
      });
    } catch (err) {
      console.error(err);
      setLoading(false);
      alert("Could not start checkout. Please try again.");
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-10">
      {/* DYNAMIC PRICING CARD */}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Reserve Your Seat
        </h2>
        <p className="mt-3 text-white/70">
          One price. Full access. Fill the form and pay securely to lock in
          your spot.
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-6">
          {checkingLocation ? (
            <div className="animate-pulse flex items-end gap-2 h-12">
              <div className="bg-white/10 h-10 w-24 rounded-lg"></div>
              <div className="bg-white/10 h-6 w-12 rounded-lg mb-1"></div>
            </div>
          ) : (
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold">{formattedPrice}</span>
              <span className="text-white/50 mb-1">{currentCurrency}</span>
            </div>
          )}
          
          <p className="text-sm text-white/50 mt-2">
            One-time payment · secure checkout via Flutterwave
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {[
              "Full masterclass access",
              "Practical, actionable system",
              "Private community access",
              "Lifetime replay (if available)",
            ].map((t) => (
              <li key={t} className="flex gap-2 items-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0 text-brand-2">
                  <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* REGISTRATION FORM */}
      <form onSubmit={handlePay} className="rounded-2xl border border-white/10 bg-black/30 p-6 space-y-4">
        <h3 className="font-semibold text-lg">Registration</h3>
        <Field label="Full name">
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-brand-2/60"
          />
        </Field>
        <Field label="Email">
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@email.com"
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-brand-2/60"
          />
        </Field>
        <Field label="WhatsApp number">
          <input
            required
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder="+234 800 000 0000"
            className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-brand-2/60"
          />
        </Field>
        
        <button
          type="submit"
          disabled={loading || checkingLocation}
          className="w-full rounded-xl px-6 py-3.5 font-semibold bg-gradient-to-r from-brand to-brand-2 text-white shadow-lg shadow-brand/30 hover:opacity-90 transition disabled:opacity-60"
        >
          {checkingLocation 
            ? "Checking location..." 
            : loading 
              ? "Opening checkout…" 
              : `Pay ${formattedPrice} & Reserve`
          }
        </button>
        
        <p className="text-xs text-white/40 text-center">
          Secure payment via Flutterwave. After payment you&apos;ll be guided to join the private group.
        </p>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm text-white/60 mb-1.5">{label}</span>
      {children}
    </label>
  );
}