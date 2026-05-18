// components/Footer.tsx
"use client";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-orange-500/20 bg-black pt-24 pb-12 text-white">
      {/* Cosmic background gradient (same as hero) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#020617] via-black to-black" />
      
      {/* Solar flare glow */}
      <div className="absolute -bottom-32 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-orange-600/10 blur-[120px] pointer-events-none" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        
        <div className="mb-20 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
              End of Transmission
            </p>
            <h2 className="text-4xl font-black uppercase tracking-tighter md:text-6xl">
              Initialize <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Your Orbit
              </span>
            </h2>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <button className="rounded-xl border border-orange-500/30 bg-neutral-900/80 px-8 py-4 font-bold text-white backdrop-blur-sm transition-colors hover:border-orange-500 hover:bg-orange-950/30 hover:shadow-[0_0_15px_rgba(249,115,22,0.2)]">
              Partner Documentation
            </button>
            <button className="rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-8 py-4 font-bold text-white shadow-[0_0_25px_rgba(234,88,12,0.4)] transition-transform hover:scale-105">
              Access Dashboard
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 border-t border-orange-500/20 pt-16 md:grid-cols-4">
          
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-neutral-200 border-l-2 border-orange-500 pl-2">System Core</h4>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">Telemetry Board</a>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">Orbital Tiers</a>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">Vector Tracking</a>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">AI Processing</a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-neutral-200 border-l-2 border-orange-500 pl-2">Partners</h4>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">Wellness Nodes</a>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">Adrenaline Vectors</a>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">Marketplace Integrations</a>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">API Access</a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-neutral-200 border-l-2 border-orange-500 pl-2">Compliance</h4>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">Data Security</a>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">AWS Infrastructure</a>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">Privacy Protocols</a>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">Terms of Vector</a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-neutral-200 border-l-2 border-orange-500 pl-2">Intelligence</h4>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">Core AI Directives</a>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">Vendor Reports</a>
            <a href="#" className="text-sm text-neutral-500 hover:text-orange-400 transition-colors">Support Matrix</a>
          </div>

        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-orange-500/20 pt-8 md:flex-row">
          <p className="text-xs text-neutral-600">
            &copy; {new Date().getFullYear()} Amazon AURIXx Enterprise. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4 rounded-lg bg-black/50 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-neutral-500 border border-orange-500/30 backdrop-blur-sm">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500"></span>
              SYS_NOMINAL
            </span>
            <span className="text-neutral-700">|</span>
            <span>UPLINK: ACTIVE</span>
            <span className="text-neutral-700">|</span>
            <span>V 4.9.2</span>
          </div>
        </div>

      </div>
    </footer>
  );
}