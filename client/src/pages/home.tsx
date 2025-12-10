import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { Features } from "@/components/home/features";
import { ProductShowcase } from "@/components/home/product-showcase";
import { Testimonials } from "@/components/home/testimonials";
import lifestyleImage from "@assets/generated_images/lifestyle_woman_relaxing_with_mask.png";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <ProductShowcase />
        
        {/* Lifestyle / Break Section */}
        <section className="relative h-[60vh] overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0">
            <img 
              src={lifestyleImage} 
              alt="Relaxing with Lumora" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
          <div className="relative z-10 text-center text-white max-w-2xl px-6">
            <h2 className="text-4xl md:text-5xl font-heading mb-6">Spa Day, Every Day</h2>
            <p className="text-lg mb-8 text-white/90">
              Turn your living room into a sanctuary. The Lumora mask is wireless, lightweight, and designed for your busy life.
            </p>
            <Button variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-black rounded-full px-10 h-14 text-lg">
              Discover the Lifestyle
            </Button>
          </div>
        </section>

        <Testimonials />
        
        {/* Final CTA */}
        <section className="py-24 bg-primary text-primary-foreground text-center">
          <div className="container mx-auto px-6 max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-heading mb-6">Ready to Glow?</h2>
            <p className="text-lg text-primary-foreground/90 mb-10">
              Try Lumora risk-free for 90 days. If you don't see results, we'll give you a full refund.
            </p>
            <a href="https://lumora-9831.bigcartel.com/product/lumora-regenmask" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 rounded-full px-14 h-16 text-xl font-bold">
                Shop Now
              </Button>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
