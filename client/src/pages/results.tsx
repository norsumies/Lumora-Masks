import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";

import result1 from "@assets/stock_images/older_woman_face_wit_82f0c6f8.jpg";
import result2 from "@assets/stock_images/older_woman_face_wit_4b2003d5.jpg";
import result3 from "@assets/stock_images/older_woman_face_wit_e215f964.jpg";

export default function Results() {
  const cases = [
    {
      id: 1,
      image: result1,
      name: "Linda, 54",
      weeks: 8,
      concern: "Deep wrinkles & loss of elasticity",
      quote: "I thought surgery was my only option. Lumora proved me wrong in 2 months."
    },
    {
      id: 2,
      image: result2,
      name: "Margaret, 62",
      weeks: 12,
      concern: "Sun spots & uneven texture",
      quote: "My skin feels thicker and more resilient. The dark spots have faded significantly."
    },
    {
      id: 3,
      image: result3,
      name: "Susan, 49",
      weeks: 6,
      concern: "Fine lines around eyes",
      quote: "The 'crow's feet' are barely visible now. I look rested even when I'm tired."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-6xl font-heading mb-6">Clinically Proven Results</h1>
            <p className="text-xl text-muted-foreground">
              See the transformation. Real users, real stories, real radiance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cases.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-secondary/20 rounded-2xl overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden group">
                  <img 
                    src={item.image} 
                    alt={`Result for ${item.name}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    After {item.weeks} Weeks
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex justify-between items-baseline mb-4">
                    <h3 className="text-2xl font-heading font-medium">{item.name}</h3>
                    <span className="text-sm text-muted-foreground">{item.concern}</span>
                  </div>
                  <p className="italic text-foreground/80 mb-6">"{item.quote}"</p>
                  
                  <div className="w-full h-px bg-border mb-6" />
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-primary">Verified Purchase</span>
                    <span className="text-muted-foreground">Lumora RegenMask™</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-24 text-center">
            <h2 className="text-3xl font-heading mb-6">Ready to start your journey?</h2>
            <Link href="/#product-showcase">
              <Button size="lg" className="rounded-full px-12 h-16 text-lg">
                Start Your Transformation
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
