import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/woman_wearing_led_therapy_mask.png";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Woman wearing Lumora LED Mask" 
          className="w-full h-full object-cover object-[center_30%] md:object-right"
        />
        {/* Gradient overlay for better text readability without obscuring the image subject */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-start text-white">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl"
        >
          <span className="inline-block px-3 py-1 mb-6 text-xs font-semibold tracking-widest uppercase bg-white/20 backdrop-blur-md rounded-full border border-white/30">
            Clinical Grade Skincare
          </span>
          <h1 className="text-5xl md:text-7xl font-heading font-medium leading-tight mb-6 text-shadow-sm">
            Future Skin <br/> Is Here
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90 font-light max-w-lg">
            Experience the power of professional LED light therapy. Reduce wrinkles, clear acne, and reveal your natural radiance in just 10 minutes a day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://lumora-9831.bigcartel.com/product/lumora-regenmask" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-full px-10 h-16 text-lg font-semibold">
                Shop The Mask
              </Button>
            </a>
            <a href="/results">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/20 rounded-full px-10 h-16 text-lg">
                See Results
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
