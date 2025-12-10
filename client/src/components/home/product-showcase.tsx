import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import productImage from "@assets/generated_images/lumora_led_mask_product_shot.png";

export function ProductShowcase() {
  return (
    <section id="product-showcase" className="py-24 bg-secondary/20 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden bg-white shadow-2xl relative z-10">
              <img 
                src={productImage} 
                alt="Lumora LED Mask" 
                className="w-full h-full object-cover p-8"
              />
            </div>
            {/* Decorative circle */}
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-rose-200/30 rounded-full blur-3xl -z-10" />
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="mb-2 text-primary font-medium tracking-wide text-sm uppercase">Bestseller</div>
            <h2 className="text-4xl md:text-5xl font-heading font-medium mb-6">The Lumora RegenMask™</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our flagship device combines 7 wavelengths of light with advanced medical-grade silicone for the most comfortable, effective home treatment available.
            </p>

            <div className="space-y-4 mb-10">
              {[
                "Reduces fine lines and wrinkles",
                "Fights acne-causing bacteria",
                "Calms redness and inflammation",
                "Flexible medical-grade silicone fit",
                "Wireless & rechargeable"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-foreground/80">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <a href="https://lumora-9831.bigcartel.com/product/lumora-regenmask" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="w-full sm:w-auto rounded-full px-12 h-16 text-xl">
                  Add to Cart - $120
                </Button>
              </a>
              <p className="text-xs text-muted-foreground mt-2 sm:mt-0">
                Free Shipping & 90-Day Guarantee
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
