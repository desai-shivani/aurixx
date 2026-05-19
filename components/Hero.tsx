// components/Hero.tsx
"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black text-white selection:bg-orange-500/30">
      {/* ----- Cosmic Atmosphere (background only - KEPT EXACTLY AS ORIGINAL) ----- */}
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

      {/* ----- Main Content ----- */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 py-24">
        
        {/* Header Section (Centered) */}
        <div className="flex flex-col items-center text-center mb-16">
          {/* Amazon-style Smile Arc */}
          <svg className="h-4 w-auto text-orange-500 mb-1 drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]" viewBox="0 0 100 20" fill="currentColor">
            <path d="M0,10 Q50,25 100,10 Q50,20 0,10 Z" />
          </svg>
          <h1 className="text-5xl font-black uppercase tracking-tight text-white md:text-6xl mb-6">
            AURIXx
          </h1>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Intelligent Command Center
          </h2>
          {/* Subtle gradient divider */}
          <div className="mt-6 h-px w-64 bg-gradient-to-r from-transparent via-neutral-600 to-transparent opacity-50" />
        </div>

        {/* Content Section (Left Aligned) */}
        <div className="w-full flex flex-col items-start text-left">
          
          {/* Highlighted Paragraph */}
          <div className="relative pl-5 border-l-4 border-orange-500 mb-12">
            <p className="text-base md:text-lg text-neutral-300 leading-relaxed max-w-3xl">
              <strong className="italic text-white font-bold">AURIXx is the ultimate game-changer for asset monetization. </strong> 
              List your physical-world business activities to sync with our high-stakes, gamified orbital ecosystem. Once live, your assets achieve booking velocity, converting real-world performance into scalable, recurring revenue streams.
            </p>
          </div>

          {/* Numbered List */}
          <div className="flex flex-col gap-5 w-full mb-14">
            {[
              "Aggregate asset streams & establish baseline.",
              "Activate booking velocity in the AURIXx cosmos.",
              "Automate performance into recurring return streams.",
              "Ascend global tiers via predictive optimization."
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="text-orange-500 font-bold uppercase text-sm md:text-base">0{i + 1}.</span>
                <span className="text-neutral-400 uppercase text-xs md:text-sm tracking-wide font-medium">{text}</span>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-start">
            {/* Secondary Button */}
            <button className="flex items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900/60 px-6 py-4 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-neutral-800 hover:border-neutral-500 w-full sm:w-auto">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
              System Register / Secure Log-in
            </button>
            
            {/* Primary Button */}
            <button className="flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-6 py-4 text-xs font-bold uppercase tracking-wider text-black shadow-[0_0_20px_rgba(249,115,22,0.3)] transition-all hover:bg-[#ea580c] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] w-full sm:w-auto">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Activate Business Connectivity
            </button>
          </div>
          
        </div>
      </div>
    </section>
  );
}