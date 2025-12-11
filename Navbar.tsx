import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { GetQuoteDialog } from "@/components/ui/get-quote-dialog";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 cursor-pointer group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center group-hover:shadow-[0_0_15px_-3px_var(--color-primary)] transition-all duration-300">
              <span className="font-display font-bold text-2xl text-white">L</span>
            </div>
            <span className="font-display font-bold text-2xl tracking-tight group-hover:text-white transition-colors">Lyf Technologies</span>
          </a>
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6 font-medium text-sm text-gray-300">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a className={`transition-colors hover:text-primary relative group py-2 ${location === link.href ? "text-primary font-bold" : ""}`}>
                {link.label}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${location === link.href ? "w-full" : ""}`}></span>
              </a>
            </Link>
          ))}
          <GetQuoteDialog 
            triggerText="Get Free Consultation"
            className="bg-white/10 hover:bg-primary hover:text-white text-white border-0 backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_20px_-5px_var(--color-primary)]"
          />
        </div>

        {/* Mobile Nav Toggle */}
        <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-20 left-0 w-full glass border-b border-white/5 p-6 flex flex-col gap-4 bg-background/95 backdrop-blur-xl"
        >
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a 
                className={`text-lg font-medium ${location === link.href ? "text-primary" : "text-gray-300"}`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
