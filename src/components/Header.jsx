import { BaggageClaim, Facebook, Instagram, Menu, Search, Twitter, X } from "lucide-react"
import { useState } from "react";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    "Home", "Destinations", "Packages", "Honeymoon Tours", "Blog", "About Us", "Contact"
  ];
    return (
        <>
        <nav className="relative z-40 container mx-auto flex justify-between items-center pt-6 md:pt-16 pb-6 px-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">Pakistan <span className="font-light">Travel Places</span></span>
          </div>
          <ul className="hidden lg:flex gap-6 text-sm font-medium uppercase tracking-wide items-center">
            {navLinks.map((link) => (
              <li key={link} className="hover:text-blue-400 cursor-pointer transition">{link}</li>
            ))}
            <Search size={18} className="cursor-pointer" />
          </ul>
          
          <button 
            className="lg:hidden p-2 focus:outline-none" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </nav>

        <div className={`fixed inset-0 bg-black/95 z-30 transition-transform duration-300 lg:hidden flex flex-col items-center justify-center gap-8 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <ul className="text-center flex flex-col gap-6 text-xl font-bold uppercase tracking-widest">
            {navLinks.map((link) => (
              <li key={link} onClick={() => setIsMenuOpen(false)} className="hover:text-blue-400 cursor-pointer">
                {link}
              </li>
            ))}
          </ul>
          <div className="flex gap-6">
             <Facebook /> <Twitter /> <Instagram />
          </div>
        </div>
        </>
    )
}

export default Header