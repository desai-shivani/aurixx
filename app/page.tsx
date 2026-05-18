// app/page.tsx
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import OrbitSection from "@/components/OrbitSection";
import TelemetryBoard from "@/components/TelemetryBoard";
import Footer from "@/components/MainFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500/30">
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <OrbitSection />
        <TelemetryBoard />
      </main>
      <Footer />
    </div>
  );
}