// components/Hero.tsx
"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black text-white selection:bg-orange-500/30">
      {/* ----- Cosmic Atmosphere (background only) ----- */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#020617] via-black to-black" />

      {/* Star particle fields */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 mix-blend-screen"
          style={{
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            opacity: 0.15,
          }}
        />
        <div
          className="absolute inset-0 mix-blend-screen"
          style={{
            backgroundImage: "radial-gradient(circle, #F97316 1px, transparent 1px)",
            backgroundSize: "112px 112px",
            backgroundPosition: "32px 32px",
            opacity: 0.1,
          }}
        />
      </div>

      {/* Solar flare glows */}
      <div className="absolute -top-32 right-0 h-[400px] w-[400px] rounded-full bg-orange-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-orange-500/10 blur-[150px] pointer-events-none" />

      {/* ----- Main Content (no overlap) ----- */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">
        
        {/* Pre-heading tagline */}
        <div className="mb-6 rounded-full border border-orange-500/20 bg-orange-950/30 px-6 py-2 backdrop-blur-md">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
            ENTERPRISE ORBITAL INTELLIGENCE
          </span>
        </div>

        {/* Main headline */}
        <h1 className="max-w-5xl bg-gradient-to-b from-white via-orange-100 to-orange-500 bg-clip-text text-6xl font-black uppercase tracking-tighter text-transparent md:text-8xl lg:text-9xl">
          Amazon AURIXx
        </h1>

        {/* Central Logo Focal Point - no overlap with text */}
        <div className="relative my-12 flex h-56 w-56 items-center justify-center rounded-full shadow-[0_0_50px_rgba(234,88,12,0.15)]">
          {/* Orbital rings */}
          <div className="absolute inset-0 rounded-full border border-orange-500/20 bg-gradient-to-br from-orange-500/5 to-transparent" />
          <div className="absolute inset-4 rounded-full border border-orange-500/10" />
          <div className="absolute inset-8 rounded-full border border-orange-400/5" />
          {/* Core gradient sun */}
          <div className="relative z-10 h-24 w-24 rounded-full bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-300 shadow-[0_0_80px_rgba(249,115,22,0.6)]" />
          {/* Badge */}
          <div className="absolute -top-2 -right-2 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
            CRITICAL
          </div>
        </div>

        {/* Tagline / subheading */}
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-white md:text-4xl">
          Orchestrate Your Position in the Enterprise Cosmos.
        </h2>

        {/* Description text */}
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-neutral-400 md:text-xl">
          Amazon AURIXx is not a dashboard. It is an orbital ecosystem for physical and
          mental experience vendors. From local yoga sanctuaries to high-adrenaline dive
          vectors, your customer experience dictates your planetary coordinate.{" "}
          <strong className="font-semibold text-orange-300">
            Ascend to outer glory, or face the solar burn.
          </strong>
        </p>

        {/* Call to Action - input + button */}
        <div className="mt-10 flex w-full max-w-xl flex-col items-center gap-4 sm:flex-row">
          <input
            type="email"
            placeholder="Enter enterprise identifier..."
            className="h-14 w-full flex-1 rounded-xl border border-orange-500/30 bg-neutral-900/50 px-5 text-white placeholder-neutral-500 outline-none backdrop-blur-md transition-all focus:border-orange-500 focus:bg-neutral-900"
          />
          <button className="h-14 w-full rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-3 font-medium text-white shadow-[0_0_25px_rgba(234,88,12,0.4)] transition-all hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(234,88,12,0.6)] sm:w-auto">
            Initialize Your Orbit
          </button>
        </div>
      </div>

      {/* Bottom fixed warning strip (does not interfere) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-red-500/40 bg-red-950/40 px-5 py-1.5 backdrop-blur-md">
        <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-red-400">
          ⚠️ SOLAR BURN WARNING: ORBIT DECAY IMMINENT FOR UNVERIFIED VECTORS ⚠️
        </p>
      </div>
    </section>
  );
}