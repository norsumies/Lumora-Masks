import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  light?: boolean;
}

export function Logo({ className, light = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2 group", className)}>
      <div className="relative flex items-center justify-center">
        <Sparkles 
          strokeWidth={1}
          className={cn(
            "w-6 h-6 transition-colors duration-300",
            light ? "text-white group-hover:text-white/80" : "text-primary group-hover:text-primary/80"
          )} 
        />
      </div>
      <span 
        className={cn(
          "font-heading text-2xl tracking-[0.25em] uppercase font-medium leading-none",
          light ? "text-white" : "text-foreground"
        )}
      >
        Lumora
      </span>
    </div>
  );
}
