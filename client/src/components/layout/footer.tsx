import { Link } from "wouter";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  return (
    <footer className="bg-secondary/30 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Logo className="mb-6" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              Bringing professional clinical skincare technology to the comfort of your home.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/"><a className="hover:text-primary transition-colors">The Lumora Mask</a></Link></li>
              <li><Link href="/"><a className="hover:text-primary transition-colors">Bundles</a></Link></li>
              <li><Link href="/"><a className="hover:text-primary transition-colors">Accessories</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/"><a className="hover:text-primary transition-colors">FAQ</a></Link></li>
              <li><Link href="/"><a className="hover:text-primary transition-colors">Contact Us</a></Link></li>
              <li><Link href="/"><a className="hover:text-primary transition-colors">Shipping & Returns</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Stay Glowing</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe for exclusive offers and skincare tips.
            </p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-2 text-sm border rounded-md focus:outline-none focus:ring-1 focus:ring-primary bg-white"
              />
              <button className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-md hover:bg-primary/90 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
          <p>© 2024 Lumora Skin. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
