import { motion } from "framer-motion";
import { Sparkles, Zap, Clock, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "7 Color Modes",
    description: "Target specific skin concerns with our full-spectrum LED technology, from anti-aging red light to acne-fighting blue light."
  },
  {
    icon: Clock,
    title: "10 Minutes Daily",
    description: "Transform your skin in less time than your morning coffee. Simple, hands-free, and effective treatments."
  },
  {
    icon: Sparkles,
    title: "Clinical Results",
    description: "FDA-cleared technology proven to stimulate collagen production and reduce inflammation by up to 35% in 4 weeks."
  },
  {
    icon: ShieldCheck,
    title: "Safe & Gentle",
    description: "Non-invasive, UV-free, and suitable for all skin types. No downtime, just immediate glow."
  }
];

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-medium mb-4">Why Lumora?</h2>
          <p className="text-muted-foreground">Professional dermatology technology, engineered for your home routine.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="w-8 h-8 text-foreground group-hover:text-primary transition-colors duration-300" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
