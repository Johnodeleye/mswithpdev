import Image from "next/image";
import RotatingQuotes from "@/components/RotatingQuotes";
import CheckoutForm from "@/components/CheckoutForm";

const LEARN = [
  {
    title: "The Content Creation Mindset",
    body: "Understand what content really is and how creators build influence from zero — no guesswork.",
  },
  {
    title: "Monetization Mastery",
    body: "The real concepts behind turning content into income, and the different ways creators get paid.",
  },
  {
    title: "Cracking the Algorithm",
    body: "How platforms decide who sees your content — explained in plain, practical terms.",
  },
  {
    title: "Train the Algorithm to Work for You",
    body: "Practical strategies so the system pushes your content instead of fighting it.",
  },
  {
    title: "Content That Converts",
    body: "How to create videos people actually watch, share, and act on.",
  },
  {
    title: "Building a Loyal Audience",
    body: "Grow real followers who trust you and buy from you — not just passive scrollers.",
  },
  {
    title: "Consistency & Growth Systems",
    body: "Simple routines that keep you posting, improving, and compounding results.",
  },
  {
    title: "From Creator to Brand",
    body: "Position yourself as an authority in your niche and stand out in a crowded feed.",
  },
];

export default function Home() {
  return (
    <div className="bg-aurora flex-1">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-black/20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 font-bold tracking-tight">
            <span className="inline-block w-8 h-8 rounded-xl" />
            <span>THE PDEV</span>
          </a>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-white/70">
            <a href="#learn" className="hover:text-white transition">What you&apos;ll learn</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#register" className="hover:text-white transition">Register</a>
          </nav>
          <a
            href="#register"
            className="rounded-full px-4 py-2 text-sm font-semibold bg-gradient-to-r from-brand to-brand-2 text-white shadow-lg shadow-brand/30 hover:opacity-90 transition"
          >
            Join Now
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="max-w-6xl mx-auto px-5 pt-14 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brand-2/90 mb-4">
            <span className="w-2 h-2 rounded-full bg-brand-2 animate-pulse" />
            Live Masterclass
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight">
            Content Creation <span className="text-gradient">Masterclass</span> with PDEV
          </h1>
          <p className="mt-5 text-lg text-white/70 max-w-xl">
            Learn how to create content that converts, understand the algorithm,
            and turn your creativity into real income — taught by{" "}
            <span className="text-white font-semibold">Perspicacious</span>.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#register"
              className="rounded-full px-6 py-3 font-semibold bg-gradient-to-r from-brand to-brand-2 text-white shadow-xl shadow-brand/30 hover:opacity-90 transition"
            >
              Reserve Your Seat
            </a>
            <a
              href="#learn"
              className="rounded-full px-6 py-3 font-semibold border border-white/20 hover:bg-white/5 transition"
            >
              What you&apos;ll learn
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 text-sm text-white/50">
            <div className="flex -space-x-2">
              {["#7c3aed", "#22d3ee", "#f59e0b"].map((c) => (
                <span
                  key={c}
                  className="w-8 h-8 rounded-full border-2 border-[#0b0b12]"
                  style={{ background: c }}
                />
              ))}
            </div>
            <span>Join creators leveling up their game.</span>
          </div>
        </div>

        {/* Portrait / floater */}
        <div className="relative floaty">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand/30 via-brand-2/20 to-brand-3/20 blur-2xl" />
          <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
            <Image
              src="/pdev.jpg"
              alt="Perspicacious (PDEV)"
              width={900}
              height={1100}
              priority
              className="w-full h-auto object-cover"
            />
          </div>
          {/* social badges */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/60 backdrop-blur px-4 py-2 rounded-full border border-white/10 text-sm">
            <span className="flex items-center gap-1.5 text-white/80">
              <YouTubeIcon /> YouTube
            </span>
            <span className="w-px h-4 bg-white/20" />
            <span className="flex items-center gap-1.5 text-white/80">
              <FacebookIcon /> Facebook
            </span>
          </div>
        </div>
      </section>

      {/* ROTATING QUOTES */}
      <section className="max-w-4xl mx-auto px-5 pb-16">
        <RotatingQuotes />
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto px-5 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              About the Masterclass
            </h2>
            <p className="mt-4 text-white/70 leading-relaxed">
              This is not another “post and pray” tutorial. The Content Creation
              Masterclass with <span className="text-white font-semibold">PDEV</span>{" "}
              is a focused, practical session that shows you exactly how content
              works — from the idea in your head to the income in your account.
            </p>
            <p className="mt-4 text-white/70 leading-relaxed">
              You&apos;ll learn how the algorithm decides who sees your content,
              how to train it to work for you, and how to build an audience that
              actually trusts you. Whether you&apos;re just starting or already
              posting, you&apos;ll leave with a clear system.
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
            <h3 className="font-semibold text-lg mb-4">Who it&apos;s for</h3>
            <ul className="space-y-3 text-white/70">
              {[
                "Beginners who want to start content creation the right way",
                "Creators stuck at low views who want to understand the algorithm",
                "Anyone who wants to monetize their content",
                "People ready to build a personal brand that stands out",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <CheckIcon />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* LEARN */}
      <section id="learn" className="max-w-6xl mx-auto px-5 py-16 md:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            What You&apos;ll Learn
          </h2>
          <p className="mt-3 text-white/60">
            A complete, practical breakdown — no fluff, no theory you can&apos;t use.
          </p>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LEARN.map((item, i) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:bg-white/[0.06] transition"
            >
              <div className="text-xs text-brand-2/80 font-semibold mb-2">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-semibold leading-snug">{item.title}</h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* REGISTER / PRICING + FORM */}
      <section id="register" className="max-w-6xl mx-auto px-5 py-16 md:py-24">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 md:p-10 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Reserve Your Seat
            </h2>
            <p className="mt-3 text-white/70">
              One price. Full access. Fill the form and pay securely to lock in
              your spot.
            </p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-6">
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold">$50</span>
                <span className="text-white/50 mb-1">USD</span>
              </div>
              <p className="text-sm text-white/50 mt-1">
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
                    <CheckIcon /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <CheckoutForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 mt-10">
        <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>© {new Date().getFullYear()} PDEV · Perspicacious. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="flex items-center gap-1.5 hover:text-white transition">
              <YouTubeIcon /> YouTube
            </a>
            <a href="#" className="flex items-center gap-1.5 hover:text-white transition">
              <FacebookIcon /> Facebook
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* --- small inline icons --- */
function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0 text-brand-2">
      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" />
    </svg>
  );
}