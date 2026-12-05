"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/XXXXXXXXXXXX"; 
const ADMIN_WHATSAPP = "https://wa.me/2348000000000";

export default function ThankYou() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const txRef = searchParams.get("ref");

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [userName, setUserName] = useState("");

  useEffect(() => {
    async function verifyPayment() {
      if (!txRef) {
        router.replace("/"); 
        return;
      }

      // 1. Check if they already used this link (localStorage check)
      const hasViewed = localStorage.getItem(`pdev_paid_${txRef}`);
      if (hasViewed === "true") {
        alert("This link has already been used. Please contact support.");
        router.replace("/");
        return;
      }

      try {
        // 2. Verify with the backend
        const res = await fetch(`/api/verify?ref=${txRef}`);
        const data = await res.json();

        if (res.ok && data.success) {
          const firstName = data.name ? data.name.split(" ")[0] : "Creator";
          setUserName(firstName);
          setStatus("success");

          // 3. Save to localStorage so they can't refresh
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

  const preventCopy = (e: React.SyntheticEvent) => {
    e.preventDefault();
    alert("Please click the button to join the group. Do not copy the link.");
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

  if (status === "error") return null;

  return (
    <main className="bg-aurora min-h-screen flex items-center justify-center px-5 py-16 select-none">
      <div className="max-w-xl w-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 md:p-10 text-center">
        
        <div className="mx-auto w-20 h-20 rounded-full bg-green-500/15 flex items-center justify-center mb-6">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        
        <h1 className="text-3xl font-bold">Payment Successful 🎉</h1>
        
        <p className="mt-3 text-lg text-white/90 font-medium">
          {userName}, your seat for the Content Creation Masterclass is secured.
        </p>
        <p className="mt-1 text-sm text-white/60">
          Please follow the instructions below carefully to get into the private group.
        </p>

        <div className="mt-8 space-y-4 text-left">
          {/* Step 1 */}
          <div className="flex gap-4 items-start bg-white/5 p-4 rounded-2xl border border-white/10">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand/20 text-brand-2 font-bold flex items-center justify-center">1</div>
            <div>
              <h3 className="font-semibold text-white">Take a Screenshot</h3>
              <p className="text-sm text-white/60 mt-1">Screenshot this page as proof of payment. You will need to send it to us in the next step.</p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-4 items-start bg-white/5 p-4 rounded-2xl border border-white/10">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand/20 text-brand-2 font-bold flex items-center justify-center">2</div>
            <div className="w-full">
              <h3 className="font-semibold text-white">Send Receipt on WhatsApp</h3>
              <p className="text-sm text-white/60 mt-1 mb-3">Click below to send your receipt to us so we know who to approve.</p>
              <a
                href={ADMIN_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-xl px-5 py-2.5 text-sm font-semibold bg-white/10 border border-white/15 hover:bg-white/20 transition"
              >
                Send Receipt on WhatsApp
              </a>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-4 items-start bg-brand/10 p-4 rounded-2xl border border-brand/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-brand text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Final Step</div>
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand text-white font-bold flex items-center justify-center">3</div>
            <div className="w-full">
              <h3 className="font-semibold text-white">Join the WhatsApp Group</h3>
              <p className="text-sm text-white/60 mt-1 mb-3">Click the button below to request to join. Your request will be approved shortly.</p>
              
              <div 
                onContextMenu={preventCopy} 
                onCopy={preventCopy} 
                onCut={preventCopy}
                onDragStart={preventCopy}
                className="relative"
              >
                <a
                  href={WHATSAPP_GROUP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  className="block text-center rounded-xl px-6 py-3.5 font-semibold bg-gradient-to-r from-brand to-brand-2 text-white shadow-lg shadow-brand/30 hover:opacity-90 transition"
                >
                  Click Here to Join Group
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-8 text-xs text-white/40">If you face any issues, reach out to us on WhatsApp.</p>
        <Link href="/" className="inline-block mt-6 text-sm text-brand-2 hover:underline">← Back to home</Link>
      </div>
    </main>
  );
}