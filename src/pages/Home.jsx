import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* ── Typewriter hook ──────────────────────────────────────────────────────── */
function useTypewriter(text, speed = 42) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (displayed.length >= text.length) {
      setDone(true);
      return;
    }
    const id = setTimeout(
      () => setDisplayed(text.slice(0, displayed.length + 1)),
      speed,
    );
    return () => clearTimeout(id);
  }, [displayed, text, speed]);

  return { displayed, done };
}

/* ── Static data ─────────────────────────────────────────────────────────── */
const CAPTION = "Simplifying community registration. One member at a time.";

const FEATURES = [
  {
    emoji: "⚡",
    title: "Instant Registration",
    body: "Onboard new community members in under two minutes with our clean, guided form.",
  },
  {
    emoji: "🔒",
    title: "Secure & Private",
    body: "All member data is stored securely. Only authorised personnel can access records.",
  },
  {
    emoji: "📱",
    title: "Works Everywhere",
    body: "Fully responsive — manage registrations seamlessly on any phone, tablet, or desktop.",
  },
];

/* ── Floating orb background decoration ──────────────────────────────────── */
function BgOrbs() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-48 -left-32 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
      <div className="absolute top-0 right-0 w-[480px] h-[480px] bg-purple-600/8 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-3xl" />
      <div className="absolute bottom-32 -right-32 w-80 h-80 bg-pink-600/8 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-16 w-64 h-64 bg-violet-600/8 rounded-full blur-3xl" />
    </div>
  );
}

/* ── Scroll indicator ─────────────────────────────────────────────────────── */
function ScrollIndicator() {
  return (
    <div className="flex flex-col items-center gap-1.5 text-gray-600">
      <span className="text-[10px] font-medium tracking-[0.2em] uppercase">
        Scroll
      </span>
      <div className="w-5 h-8 rounded-full border-2 border-gray-700/60 flex items-start justify-center pt-1">
        <div className="w-0.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" />
      </div>
    </div>
  );
}

/* ── Main page ───────────────────────────────────────────────────────────── */
export default function Home() {
  const [visible, setVisible] = useState(false);
  const { displayed, done } = useTypewriter(CAPTION, 38);

  useEffect(() => {
    const id = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(id);
  }, []);

  /* helper: fade-in-up with per-element delay */
  const fadeClass = (delay = 0) =>
    visible ? `animate-fade-in-up` : "opacity-0";

  return (
    <div className="relative">
      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        <BgOrbs />

        {/* Badge */}
        <div
          className={`${fadeClass()} mb-8`}
          style={{ animationDelay: "0.05s" }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse-slow" />
            Community Registration Platform
          </span>
        </div>

        {/* Headline */}
        <h1
          className={`${fadeClass()} text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[1.05] tracking-tight mb-6`}
          style={{ animationDelay: "0.15s" }}
        >
          Welcome to{" "}
          <span className="gradient-text block sm:inline">Move-In</span>
        </h1>

        {/* Typewriter caption */}
        <div
          className={`${fadeClass()} mb-10 h-12 sm:h-10 flex items-center justify-center`}
          style={{ animationDelay: "0.28s" }}
        >
          <p className="text-lg sm:text-xl text-gray-400 max-w-xl leading-relaxed">
            {displayed}
            {!done && (
              <span className="inline-block w-[2px] h-5 bg-indigo-400 ml-0.5 align-middle animate-blink" />
            )}
          </p>
        </div>

        {/* CTA buttons */}
        <div
          className={`${fadeClass()} flex flex-col sm:flex-row items-center gap-4`}
          style={{ animationDelay: "0.40s" }}
        >
          <Link
            to="/register"
            className="btn-primary text-base min-w-52 text-center"
          >
            <span>Get Started — Register Now</span>
          </Link>
          <a
            href="#features"
            className="btn-outline text-base min-w-40 text-center"
          >
            Learn More
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className={`${fadeClass()} absolute bottom-8 left-1/2 -translate-x-1/2`}
          style={{ animationDelay: "0.70s" }}
        >
          <ScrollIndicator />
        </div>
      </section>

      {/* ── FEATURES ────────────────────────────────────────────────────────── */}
      <section id="features" className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section heading */}
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight">
              Everything you need to{" "}
              <span className="gradient-text">manage members</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
              A complete platform designed to make community management
              effortless — from day one.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className="group glass-card rounded-2xl p-8 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-indigo-500/5 cursor-default"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all duration-300">
                  {f.emoji}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ──────────────────────────────────────────────────────── */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative glass-card rounded-3xl p-10 sm:p-16 text-center overflow-hidden border border-indigo-500/15">
            {/* subtle gradient fill */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-600/5 via-transparent to-purple-600/5"
            />
            {/* decorative ring */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full border border-indigo-500/10 animate-spin-slow"
            />

            <h2 className="relative text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
              Ready to get started?
            </h2>
            <p className="relative text-gray-400 text-lg max-w-md mx-auto mb-8 leading-relaxed">
              Registration takes less than two minutes. Join the community
              today.
            </p>
            <Link
              to="/register"
              className="btn-primary inline-flex items-center gap-2 text-base"
            >
              <span>Register Now</span>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-800/50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-black text-xs">M</span>
            </div>
            <span className="text-gray-400 font-semibold text-sm">Move-In</span>
          </div>
          <p className="text-gray-700 text-sm">
            © {new Date().getFullYear()} Move-In. All rights reserved.
          </p>
          <Link
            to="/register"
            className="text-gray-500 hover:text-indigo-400 text-sm font-medium transition-colors duration-200"
          >
            Register a Member →
          </Link>
        </div>
      </footer>
    </div>
  );
}
