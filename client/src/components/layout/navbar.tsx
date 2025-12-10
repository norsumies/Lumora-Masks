import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="text-2xl font-heading font-bold tracking-widest text-foreground">
            LUMORA
          </a>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/"><a className="text-sm font-medium hover:text-primary transition-colors">Shop</a></Link>
          <Link href="/"><a className="text-sm font-medium hover:text-primary transition-colors">Science</a></Link>
          <Link href="/"><a className="text-sm font-medium hover:text-primary transition-colors">Reviews</a></Link>
          <Link href="/"><a className="text-sm font-medium hover:text-primary transition-colors">FAQ</a></Link>
        </div>

        {/* Icons */}
        <div className="hidden md:flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="hover:bg-transparent hover:text-primary">
            <ShoppingBag className="w-5 h-5" />
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="flex flex-col p-6 space-y-4">
              <Link href="/"><a className="text-lg font-medium">Shop</a></Link>
              <Link href="/"><a className="text-lg font-medium">Science</a></Link>
              <Link href="/"><a className="text-lg font-medium">Reviews</a></Link>
              <Link href="/"><a className="text-lg font-medium">FAQ</a></Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
