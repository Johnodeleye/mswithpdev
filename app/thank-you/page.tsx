import Link from "next/link";

const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/XXXXXXXXXXXX"; 
const ADMIN_WHATSAPP = "https://wa.me/2348000000000"; 

export default function ThankYou() {
  return (
    <main className="bg-aurora min-h-screen flex items-center justify-center px-5 py-16">
      <div className="max-w-lg w-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
        <div className="mx-auto w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center mb-4">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold">Payment Successful 🎉</h1>
        <p className="mt-3 text-white/70">
          Take a screenshot of this page (or your payment receipt), then send it
          to us on WhatsApp so we can approve you into the private group.
        </p>

        <div className="mt-6 space-y-3">
          <a
            href={ADMIN_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl px-6 py-3.5 font-semibold bg-white/10 border border-white/15 hover:bg-white/15 transition"
          >
            1 · Send Your Receipt on WhatsApp
          </a>
          <a
            href={WHATSAPP_GROUP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl px-6 py-3.5 font-semibold bg-gradient-to-r from-brand to-brand-2 text-white shadow-lg shadow-brand/30 hover:opacity-90 transition"
          >
            2 · Join the WhatsApp Group
          </a>
        </div>

        <p className="mt-5 text-xs text-white/40">
          Your join request will be approved once your payment is verified.
        </p>

        <Link href="/" className="inline-block mt-6 text-sm text-brand-2 hover:underline">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}