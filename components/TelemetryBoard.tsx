// components/TelemetryBoard.tsx
"use client";

import React, { useState, useEffect } from "react";

const nodes = [
  {
    id: "A",
    title: "LEO Satellite Ingestion",
    description: "Raw kinetic activity data captured via low-earth orbit arrays.",
    radius: 120,
    angle: 225,
    telemetry: {
      status: "SYNCING",
      latency: "14ms",
      band: "X-Band (8.4 GHz)",
      throughput: "1.2 Gbps",
    },
  },
  {
    id: "B",
    title: "AWS Ground Station Matrix",
    description: "Planetary downlink processing and initial noise filtration.",
    radius: 200,
    angle: 315,
    telemetry: {
      status: "LOCKED",
      latency: "8ms",
      band: "Ka-Band",
      throughput: "3.4 Gbps",
    },
  },
  {
    id: "C",
    title: "AURIXx Intelligence Core",
    description: "Central AI processing, sentiment analysis, and vector mapping.",
    radius: 280,
    angle: 45,
    telemetry: {
      status: "OPTIMIZED",
      latency: "2ms",
      band: "Internal Fiber",
      throughput: "100 Gbps",
    },
  },
  {
    id: "D",
    title: "Partner Dashboard (Earth-to-Venus)",
    description: "Final UI visualization and tier progression mechanic.",
    radius: 360,
    angle: 135,
    telemetry: {
      status: "LIVE",
      latency: "12ms",
      band: "HTTPS / WSS",
      throughput: "Real-time",
    },
  },
];

export default function TelemetryBoard() {
  const [activeNode, setActiveNode] = useState(nodes[0]);
  const [dataStream, setDataStream] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const hash = Math.random().toString(16).substring(2, 10).toUpperCase();
      const packet = `[PKT-${hash}] SYS_ACK_OK -> ${activeNode.id}`;
      setDataStream((prev) => [packet, ...prev].slice(0, 5));
    }, 1500);
    return () => clearInterval(interval);
  }, [activeNode]);

  return (
    <section className="min-h-screen bg-black p-6 font-sans text-white md:p-12 lg:p-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 border-l-4 border-orange-500 pl-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
            ⚠️ LIVE TELEMETRY FEED ⚠️
          </p>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-white md:text-5xl">
            Telemetry Control Board
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="relative flex min-h-[500px] items-center justify-center overflow-hidden rounded-3xl border border-orange-500/20 bg-neutral-950/50 p-8 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] lg:col-span-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-900/10 via-black to-black opacity-80" />

            <svg
              viewBox="0 0 800 800"
              className="relative z-10 w-full max-w-[700px] overflow-visible drop-shadow-2xl"
            >
              <defs>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="criticalGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="12" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {[120, 200, 280, 360].map((r, i) => (
                <circle
                  key={`ring-${i}`}
                  cx="400"
                  cy="400"
                  r={r}
                  fill="none"
                  className="stroke-orange-500/30 stroke-[1.5]"
                  strokeDasharray="8 8"
                />
              ))}

              <g filter="url(#glow)">
                <circle
                  cx="400"
                  cy="400"
                  r="35"
                  className="fill-orange-500 animate-pulse"
                />
                <circle
                  cx="400"
                  cy="400"
                  r="50"
                  fill="none"
                  className="stroke-orange-400/60 stroke-[2] animate-[spin_10s_linear_infinite]"
                  strokeDasharray="10 20"
                />
              </g>
              <text
                x="400"
                y="405"
                textAnchor="middle"
                alignmentBaseline="middle"
                className="fill-black text-[10px] font-bold tracking-widest"
              >
                CORE
              </text>

              {nodes.map((node) => {
                const rad = (node.angle * Math.PI) / 180;
                const cx = 400 + node.radius * Math.cos(rad);
                const cy = 400 + node.radius * Math.sin(rad);
                const isActive = activeNode.id === node.id;

                return (
                  <g
                    key={node.id}
                    className="cursor-pointer transition-all duration-300"
                    onClick={() => setActiveNode(node)}
                    onMouseEnter={() => setActiveNode(node)}
                  >
                    <line
                      x1="400"
                      y1="400"
                      x2={cx}
                      y2={cy}
                      stroke={isActive ? "rgba(249,115,22,0.6)" : "rgba(249,115,22,0.15)"}
                      strokeWidth={isActive ? "2" : "1"}
                      strokeDasharray="4 4"
                    />

                    <circle
                      cx={cx}
                      cy={cy}
                      r="16"
                      fill="#000"
                      className={`stroke-2 transition-colors duration-300 ${
                        isActive ? "stroke-orange-500" : "stroke-neutral-700"
                      }`}
                    />

                    <circle
                      cx={cx}
                      cy={cy}
                      r={isActive ? "6" : "4"}
                      className={`transition-all duration-300 ${
                        isActive ? "fill-orange-400" : "fill-neutral-500"
                      }`}
                      filter={isActive ? "url(#glow)" : ""}
                    />

                    <text
                      x={cx + (node.angle > 90 && node.angle < 270 ? -25 : 25)}
                      y={cy + 4}
                      fill={isActive ? "#FDBA74" : "#737373"}
                      textAnchor={node.angle > 90 && node.angle < 270 ? "end" : "start"}
                      className="text-xs font-mono font-bold tracking-widest transition-colors"
                    >
                      [{node.id}]
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-4">
            <div className="rounded-2xl border border-orange-500/30 bg-neutral-900/40 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  NETWORK STATUS
                </p>
                <span className="rounded-full border border-red-500/50 bg-red-950/50 px-2 py-0.5 text-[9px] font-black text-red-400">
                  ⚠️ CRITICAL ALERT
                </span>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white">ORBITAL STATUS</h3>
                  <p className="mt-1 font-mono text-xl font-bold text-orange-500">
                    ACTIVE
                  </p>
                </div>
                <div className="text-right">
                  <h3 className="text-sm font-bold text-white">SYNC RATE</h3>
                  <p className="mt-1 font-mono text-xl font-bold text-orange-300">
                    99.87%
                  </p>
                </div>
              </div>
              <div className="mt-4 rounded-lg border border-orange-500/20 bg-black/40 p-2">
                <p className="font-mono text-[10px] font-bold text-orange-400">
                  ⚠️ CRITICAL: SYSTEM AT 98% CAPACITY — SOLAR FLARE DETECTED
                </p>
              </div>
            </div>

            <div className="flex-1 rounded-2xl border-2 border-orange-500/40 bg-orange-950/20 p-6 backdrop-blur-sm transition-all duration-300 shadow-[0_0_30px_rgba(249,115,22,0.1)]">
              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-orange-500">
                Selected Node [{activeNode.id}]
              </p>
              <h3 className="mb-2 text-xl font-bold text-white">
                {activeNode.title}
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-neutral-400">
                {activeNode.description}
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg border border-orange-500/30 bg-black/50 p-3">
                  <span className="block text-[10px] text-neutral-500">STATUS</span>
                  <span className="font-mono text-sm text-green-400">
                    {activeNode.telemetry.status}
                  </span>
                </div>
                <div className="rounded-lg border border-orange-500/30 bg-black/50 p-3">
                  <span className="block text-[10px] text-neutral-500">LATENCY</span>
                  <span className="font-mono text-sm text-orange-300">
                    {activeNode.telemetry.latency}
                  </span>
                </div>
                <div className="rounded-lg border border-orange-500/30 bg-black/50 p-3">
                  <span className="block text-[10px] text-neutral-500">BAND</span>
                  <span className="font-mono text-sm text-neutral-300">
                    {activeNode.telemetry.band}
                  </span>
                </div>
                <div className="rounded-lg border border-orange-500/30 bg-black/50 p-3">
                  <span className="block text-[10px] text-neutral-500">CAPACITY</span>
                  <span className="font-mono text-sm text-neutral-300">
                    {activeNode.telemetry.throughput}
                  </span>
                </div>
              </div>
            </div>

            <div className="h-32 overflow-hidden rounded-2xl border border-orange-500/30 bg-black p-4 font-mono text-xs">
              <p className="mb-2 text-[10px] tracking-[0.2em] text-neutral-600">
                &gt; LIVE_VECTOR_FEED
              </p>
              <div className="flex flex-col gap-1 text-neutral-500">
                {dataStream.map((line, idx) => (
                  <p
                    key={idx}
                    className={`${
                      idx === 0 ? "text-orange-400 opacity-100" : "opacity-50"
                    }`}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}