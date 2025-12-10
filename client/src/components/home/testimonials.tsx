import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star } from "lucide-react";
import skinImage from "@assets/generated_images/radiant_skin_model_close_up.png";

const testimonials = [
  {
    name: "Sarah J.",
    role: "Verified Buyer",
    content: "I've used expensive creams for years, but nothing changed my skin like this mask. My redness is gone and my skin feels so much firmer after just 3 weeks.",
    rating: 5
  },
  {
    name: "Dr. Emily Chen",
    role: "Dermatologist",
    content: "Lumora offers the correct wavelengths for actual clinical results. It's the only home device I recommend to my patients for maintenance between visits.",
    rating: 5
  },
  {
    name: "Jessica M.",
    role: "Verified Buyer",
    content: "I struggled with adult acne for years. The blue light setting on this mask cleared it up when nothing else worked. It's truly a miracle product.",
    rating: 5
  },
  {
    name: "Amanda R.",
    role: "Beauty Editor",
    content: "Sleek, comfortable, and effective. It's become the most important part of my evening routine. The glow is real!",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16">
          
          {/* Left: Visual */}
          <div className="w-full md:w-1/3 hidden md:block">
            <div className="sticky top-24">
              <img 
                src={skinImage} 
                alt="Radiant Skin Result" 
                className="w-full h-[500px] object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg">
                <div className="text-4xl font-heading font-bold text-primary mb-1">97%</div>
                <p className="text-sm text-muted-foreground">of users reported visible improvement in skin texture within 4 weeks.</p>
              </div>
            </div>
          </div>

          {/* Right: Carousel */}
          <div className="w-full md:w-2/3 flex flex-col justify-center">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-heading font-medium mb-4">Real Results, Real People</h2>
              <p className="text-muted-foreground">Join over 50,000 glowing customers.</p>
            </div>

            <Carousel className="w-full max-w-xl">
              <CarouselContent>
                {testimonials.map((t, i) => (
                  <CarouselItem key={i}>
                    <div className="p-8 border rounded-2xl bg-secondary/10 h-full">
                      <div className="flex gap-1 mb-6 text-primary">
                        {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                      </div>
                      <p className="text-xl italic font-heading mb-8 leading-relaxed">"{t.content}"</p>
                      <div>
                        <div className="font-bold">{t.name}</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wider">{t.role}</div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex gap-4 mt-8 ml-2">
                <CarouselPrevious className="static translate-y-0" />
                <CarouselNext className="static translate-y-0" />
              </div>
            </Carousel>
          </div>

        </div>
      </div>
    </section>
  );
}
