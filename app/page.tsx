import Hero from "@/components/Hero";
import Plans from "@/components/Plans";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="bg-[F8F9FA]">
      <Hero />
      <Services />
      <h2 className="w-full text-center text-2xl md:text-4xl font-semibold py-6">
        All Products
      </h2>
      <Plans />
      <Testimonials />
    </div>
  );
}
