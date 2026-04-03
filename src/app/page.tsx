import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TireFinder from "@/components/TireFinder";
import Products from "@/components/Products";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-900">
      <Header />
      <Hero />
      <TireFinder />
      <Products />
      <Features />
      <Testimonials />
      <Footer />
    </main>
  );
}
