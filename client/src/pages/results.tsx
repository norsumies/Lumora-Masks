import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

// Case 1: Wrinkles
import wrinklesBefore from "@assets/stock_images/older_woman_with_wri_4ef5643b.jpg";
import wrinklesAfter from "@assets/stock_images/older_woman_smooth_s_a3032c39.jpg";

// Case 2: Texture/Spots
import spotsBefore from "@assets/stock_images/mature_woman_with_su_3b0d7f17.jpg";
import spotsAfter from "@assets/stock_images/mature_woman_clear_s_e855ba03.jpg";

// Case 3: Eyes
import eyesBefore from "@assets/stock_images/middle_aged_woman_ey_f5a3a561.jpg";
import eyesAfter from "@assets/stock_images/middle_aged_woman_sm_8dfb530e.jpg";

export default function Results() {
  const cases = [
    {
      id: 1,
      name: "Linda, 54",
      weeks: 8,
      concern: "Deep wrinkles & loss of elasticity",
      quote: "I thought surgery was my only option. Lumora proved me wrong in 2 months.",
      beforeImage: wrinklesBefore,
      afterImage: wrinklesAfter
    },
    {
      id: 2,
      name: "Margaret, 62",
      weeks: 12,
      concern: "Sun spots & uneven texture",
      quote: "My skin feels thicker and more resilient. The dark spots have faded significantly.",
      beforeImage: spotsBefore,
      afterImage: spotsAfter
    },
    {
      id: 3,
      name: "Susan, 49",
      weeks: 6,
      concern: "Fine lines around eyes",
      quote: "The 'crow's feet' are barely visible now. I look rested even when I'm tired.",
      beforeImage: eyesBefore,
      afterImage: eyesAfter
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
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-inner bg-secondary/10">
                          <img 
                            src={item.beforeImage} 
                            alt={`Before result for ${item.name}`} 
                            className="w-full h-full object-cover" 
                          />
                          <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            Before
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg ring-1 ring-black/5">
                          <img 
                            src={item.afterImage} 
                            alt={`After result for ${item.name}`} 
                            className="w-full h-full object-cover" 
                          />
                          <div className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            After
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground uppercase tracking-widest">
                      <span>Day 1</span>
                      <ArrowRight className="w-3 h-3" />
                      <span>Week {item.weeks}</span>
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

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-heading mb-6">Ready to start your journey?</h2>
              <p className="text-lg text-muted-foreground mb-10">
                Join thousands of women who have rediscovered their radiance. Try it risk-free for 90 days.
              </p>
              <Link href="/#product-showcase">
                <Button size="lg" className="rounded-full px-12 h-16 text-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                  Start Your Transformation - $120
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
