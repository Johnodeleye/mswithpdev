"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

const ADMIN_WHATSAPP = "https://wa.me/2349132445279"; 

export default function ThankYou() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const txRef = searchParams.get("ref");

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [receiptData, setReceiptData] = useState<any>(null);
  const [showReceipt, setShowReceipt] = useState(false);

  useEffect(() => {
    async function verifyPayment() {
      if (!txRef) {
        router.replace("/"); 
        return;
      }

      const hasViewed = localStorage.getItem(`pdev_paid_${txRef}`);
      if (hasViewed === "true") {
        alert("This link has already been used. Please check your WhatsApp.");
        router.replace("/");
        return;
      }

      try {
        const res = await fetch(`/api/verify?ref=${txRef}`);
        const data = await res.json();

        if (res.ok && data.success) {
          const firstName = data.name ? data.name.split(" ")[0] : "Creator";
          setReceiptData({
            name: data.name || "Customer",
            firstName: firstName,
            email: data.email,
            amount: data.amount,
            currency: data.currency,
            date: new Date(data.date).toLocaleString("en-NG", {
              dateStyle: "medium",
              timeStyle: "short",
            }),
            txRef: data.txRef,
          });
          setStatus("success");
          localStorage.setItem(`pdev_paid_${txRef}`, "true");
        } else {
          router.replace("/");
        }
      } catch (err) {
        router.replace("/");
      }
    }
    verifyPayment();
  }, [txRef, router]);

  // Anti-copy for the WhatsApp button
  const preventCopy = (e: React.SyntheticEvent) => {
    e.preventDefault();
    alert("Please click the button to open WhatsApp.");
  };

  if (status === "loading") {
    return (
      <main className="bg-aurora min-h-screen flex items-center justify-center px-5">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-2 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Verifying your payment securely...</p>
        </div>
      </main>
    );
  }

  if (status === "error" || !receiptData) return null;

  return (
    <main className="bg-aurora min-h-screen flex items-center justify-center px-5 py-16 select-none">
      <div className="max-w-xl w-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 md:p-10 text-center relative">
        
        {/* Success Icon */}
        <div className="mx-auto w-20 h-20 rounded-full bg-green-500/15 flex items-center justify-center mb-6">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        
        <h1 className="text-3xl font-bold">Payment Successful 🎉</h1>
        
        <p className="mt-3 text-lg text-white/90 font-medium">
          {receiptData.firstName}, your seat for the Content Creation Masterclass is secured.
        </p>
        <p className="mt-1 text-sm text-white/60">
          Please follow the instructions below carefully.
        </p>

        <div className="mt-8 space-y-4 text-left">
          {/* Step 1 */}
          <div className="flex gap-4 items-start bg-white/5 p-4 rounded-2xl border border-white/10">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand/20 text-brand-2 font-bold flex items-center justify-center">1</div>
            <div className="w-full">
              <h3 className="font-semibold text-white">View Your Receipt</h3>
              <p className="text-sm text-white/60 mt-1 mb-3">Click the button below to open your official payment receipt.</p>
              <button
                onClick={() => setShowReceipt(true)}
                className="inline-block rounded-xl px-5 py-2.5 text-sm font-semibold bg-white/10 border border-white/15 hover:bg-white/20 transition cursor-pointer"
              >
                View Payment Receipt
              </button>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-4 items-start bg-brand/10 p-4 rounded-2xl border border-brand/30 relative overflow-hidden">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand text-white font-bold flex items-center justify-center">2</div>
            <div className="w-full">
              <h3 className="font-semibold text-white">Send Screenshot on WhatsApp</h3>
              <p className="text-sm text-white/60 mt-1 mb-3">
                Screenshot the receipt from Step 1 and send it to us on WhatsApp so we can approve you into the private group.
              </p>
              
              <div 
                onContextMenu={preventCopy} 
                onCopy={preventCopy} 
                className="relative"
              >
                <a
                  href={ADMIN_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  className="block text-center rounded-xl px-6 py-3.5 font-semibold bg-gradient-to-r from-brand to-brand-2 text-white shadow-lg shadow-brand/30 hover:opacity-90 transition"
                >
                  Send Receipt on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <Link href="/" className="inline-block mt-8 text-sm text-brand-2 hover:underline">← Back to home</Link>
      </div>

      {/* 🚨 THE DIGITAL RECEIPT MODAL 🚨 */}
      {showReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
          <div className="bg-[#0f0f18] border border-white/10 rounded-3xl p-6 md:p-8 max-w-sm w-full relative animate-in fade-in zoom-in duration-200">
            
            {/* Receipt Header */}
            <div className="text-center pb-6 border-b border-dashed border-white/20">
              <div className="w-12 h-12 bg-brand/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-brand-2">
                  <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-white">Payment Receipt</h2>
              <p className="text-xs text-white/50 mt-1">PERSPICACIOUS ACADEMY</p>
            </div>

            {/* Receipt Details */}
            <div className="py-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-white/50">Amount Paid</span>
                <span className="font-bold text-lg text-white">
                  {receiptData.currency === "NGN" ? "₦" : "$"}{receiptData.amount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-white/50">Name</span>
                <span className="font-medium text-white">{receiptData.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-white/50">Date</span>
                <span className="font-medium text-white text-sm">{receiptData.date}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-white/50">Payment Method</span>
                <span className="font-medium text-white text-sm">Card / Transfer</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-white/50">Ref</span>
                <span className="font-mono text-xs text-white/70">{receiptData.txRef}</span>
              </div>
            </div>

            {/* Receipt Footer */}
            <div className="pt-6 border-t border-dashed border-white/20 text-center">
              <p className="text-xs text-green-400 font-medium bg-green-400/10 inline-block px-3 py-1 rounded-full mb-4">
                Status: Paid Successfully
              </p>
              <button
                onClick={() => setShowReceipt(false)}
                className="w-full rounded-xl px-6 py-3 font-semibold bg-white/10 hover:bg-white/20 text-white transition"
              >
                Close & Screenshot
              </button>
            </div>

          </div>
        </div>
      )}

    </main>
  );
}