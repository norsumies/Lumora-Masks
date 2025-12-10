import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

// Case 1: Wrinkles (Linda)
import lindaComparison from "@assets/elderly-woman-shows-smoother-glowing-skin-before-after-wrinkle_1765383277838.jpg";

// Case 2: Texture/Spots (Margaret)
import margaretComparison from "@assets/aging-skin-changes-collage-photos-600nw-2440513079_1765383277941.jpg";

// Case 3: Eyes (Susan)
import susanComparison from "@assets/istockphoto-1271005709-612x612_1765383277905.jpg";

export default function Results() {
  const cases = [
    {
      id: 1,
      name: "Linda, 62",
      weeks: 8,
      concern: "Deep wrinkles & loss of elasticity",
      quote: "I thought surgery was my only option. Lumora proved me wrong in 2 months.",
      comparisonImage: lindaComparison
    },
    {
      id: 2,
      name: "Margaret, 62",
      weeks: 12,
      concern: "Sun spots & uneven texture",
      quote: "My skin feels thicker and more resilient. The dark spots have faded significantly.",
      comparisonImage: margaretComparison
    },
    {
      id: 3,
      name: "Susan, 49",
      weeks: 6,
      concern: "Fine lines around eyes",
      quote: "The 'crow's feet' are barely visible now. I look rested even when I'm tired.",
      comparisonImage: susanComparison
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="text-sm font-bold tracking-widest uppercase text-primary">Real Transformations</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-heading mb-6">Clinically Proven Results</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                See the difference 10 minutes a day can make. These are real results from verified Lumora users.
              </p>
            </motion.div>
          </div>

          <div className="space-y-24">
            {cases.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-secondary/20"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  
                  {/* Text Content */}
                  <div className={`order-2 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-baseline justify-between mb-2">
                      <h3 className="text-3xl font-heading font-medium">{item.name}</h3>
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                        {item.weeks} Weeks
                      </span>
                    </div>
                    <p className="text-muted-foreground font-medium mb-6">{item.concern}</p>
                    
                    <blockquote className="text-xl italic text-foreground/80 mb-8 leading-relaxed border-l-2 border-primary pl-6">
                      "{item.quote}"
                    </blockquote>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      Verified Purchase • Lumora RegenMask™
                    </div>
                  </div>

                  {/* Images Comparison */}
                  <div className={`order-1 ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="relative rounded-2xl overflow-hidden shadow-lg ring-1 ring-black/5 group">
                      <img 
                        src={item.comparisonImage} 
                        alt={`Before and After result for ${item.name}`} 
                        className="w-full h-auto object-cover" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                        <span className="text-white text-sm font-medium tracking-wider uppercase">
                          Unretouched Results
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-32 mb-16 text-center bg-secondary/30 rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
              <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[100px]" />
              <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-rose-200/30 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
              <h2 className="text-3xl md:text-5xl font-heading mb-6">Ready to start your journey?</h2>
              <p className="text-lg text-muted-foreground mb-10">
                Join thousands of women who have rediscovered their radiance. Try it risk-free for 90 days.
              </p>
              <Link href="https://lumora-9831.bigcartel.com/product/lumora-regenmask" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="rounded-full px-10 h-14 text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                  Start Your Transformation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
