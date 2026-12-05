"use client";

import { useState } from "react";

declare global {
  interface Window {
    FlutterwaveCheckout?: (opts: Record<string, unknown>) => void;
  }
}

const FLW_PUBLIC_KEY = process.env.NEXT_PUBLIC_FLW_PUBLIC_KEY ?? "FLWPUBK_TEST-xxxxx";
const PRICE_USD = 50;

export default function CheckoutForm() {
  const [form, setForm] = useState({ name: "", email: "", whatsapp: "" });
  const [loading, setLoading] = useState(false);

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
    setLoading(true);
    try {
      await loadScript();
      const txRef = `PDEV-${Date.now()}`;
      window.FlutterwaveCheckout?.({
        public_key: FLW_PUBLIC_KEY,
        tx_ref: txRef,
        amount: PRICE_USD,
        currency: "USD",
        payment_options: "card",
        customer: {
          email: form.email,
          name: form.name,
          phone_number: form.whatsapp,
        },
        customizations: {
          title: "Content Creation Masterclass with PDEV",
          description: "Masterclass seat reservation",
          logo: "/pdev.jpg",
        },
        callback: () => {
          // success → send to thank-you page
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
        disabled={loading}
        className="w-full rounded-xl px-6 py-3.5 font-semibold bg-gradient-to-r from-brand to-brand-2 text-white shadow-lg shadow-brand/30 hover:opacity-90 transition disabled:opacity-60"
      >
        {loading ? "Opening checkout…" : `Pay $${PRICE_USD} & Reserve`}
      </button>
      <p className="text-xs text-white/40 text-center">
        Secure payment via Flutterwave. After payment you&apos;ll be guided to join the private group.
      </p>
    </form>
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