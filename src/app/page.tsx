import Hero from "@/components/hero/Hero";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-bg-cream">
      <Navbar />
      <div className="pt-[70px]">
        <Hero />
      </div>
    </main>
  );
}
