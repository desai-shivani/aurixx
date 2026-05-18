// components/OrbitSection.tsx
"use client";

const orbitData = [
  {
    tag: "⚠️ TIER 01: [CRITICAL WARNING - THE INNER CORE] ⚠️",
    title: "The Mercury Threshold & Sunburn",
    subtitle: "Underperforming Orbits (Negative Sentiment / Churn)",
    description:
      "Fail to deliver authentic customer experiences, and your business vector decays. Slipping from Earth to the barren planes of Mars, down to Mercury, until absolute system liquidation—The Sunburn.",
    visualCue: "border-l-4 border-l-red-600 bg-gradient-to-r from-red-950/20 to-orange-950/5 shadow-[inset_0_0_30px_rgba(220,38,38,0.1)]",
    criticalBadge: "CRITICAL: SOLAR BURN RISK",
  },
  {
    tag: "TIER 02: [THE FOUNDATION - STANDARDIZED STATE]",
    title: "The Earth Baseline",
    subtitle: "Operational Equilibrium (Standard MVP Launch Node)",
    description:
      "Where every adventure, wellness, and kinetic partner begins. Track your daily uploads, process check-ins, and anchor your local physical footprint firmly on the baseline grid.",
    visualCue: "border-l-4 border-l-slate-700",
    criticalBadge: null,
  },
  {
    tag: "TIER 03: [THE ASCENSION - GROWTH STATE]",
    title: "Deep Space Acceleration",
    subtitle: "Velocity Orbits (High Retention / Positive Volume)",
    description:
      "As customer retention scales and booking volumes surge, AURIXx algorithms automatically propel your dashboard architecture outward into high-yield, uninterrupted growth vectors.",
    visualCue: "border border-orange-500/20 shadow-[inset_0_0_15px_rgba(249,115,22,0.2)]",
    criticalBadge: null,
  },
  {
    tag: "TIER 04: [THE ULTIMATE FRONTIER - REVENUE MAXIMIZATION]",
    title: "The Venus Horizon & Beyond",
    subtitle: "Infinite Expansion (Elite Tier Multi-Vendor Domination)",
    description:
      "The absolute pinnacle of marketplace dominance. Earn maximum regional revenue to cross the outer system boundary, unlocking predictive AI automations, zero-latency caching, and full space-to-dashboard telemetry integration.",
    visualCue: "border-l-4 border-l-amber-500 bg-gradient-to-r from-amber-950/10 to-transparent shadow-[0_0_20px_rgba(245,158,11,0.1)]",
    criticalBadge: null,
  },
];

export default function OrbitSection() {
  return (
    <section className="relative bg-black py-32 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-900/30 via-black to-black" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-20 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-400 border-b border-orange-500/30 inline-block pb-2">
            ⚡ Orbital Progression Mechanics ⚡
          </p>
          <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl lg:text-6xl">
            The Solar Progression System
          </h2>
        </div>

        <div className="mx-auto flex max-w-6xl flex-col gap-8">
          {orbitData.map((item, index) => (
            <div
              key={index}
              className={`group relative flex flex-col justify-center rounded-2xl border border-neutral-800/80 bg-neutral-950/60 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 md:p-8 ${item.visualCue}`}
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-neutral-500 group-hover:text-orange-400/80 transition-colors">
                    {item.tag}
                  </p>
                  <h3 className="mb-1 text-2xl font-bold text-white md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mb-4 text-sm font-medium tracking-wide text-orange-300 md:mb-0">
                    {item.subtitle}
                  </p>
                </div>
                {item.criticalBadge && (
                  <div className="animate-pulse rounded-full border border-red-500 bg-red-950/60 px-3 py-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-red-400">
                      {item.criticalBadge}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 md:mt-6">
                <p className="max-w-4xl text-base leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </div>

              <div className="absolute right-6 top-6 hidden h-2 w-2 rounded-full bg-neutral-700 group-hover:animate-pulse group-hover:bg-orange-500 md:block" />
            </div>
          ))}
        </div>
        
        {/* Global Warning Gradient */}
        <div className="mt-20 h-px w-full bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
      </div>
    </section>
  );
}