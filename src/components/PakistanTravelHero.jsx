import { Phone, Mail, Facebook, Twitter, Instagram, Lock } from 'lucide-react';
import Booking from './Booking';
import HeroSection from './HeroSection';
import Header from './Header';

const PakistanTravelHero = () => {
  return (
    <div className="font-sans text-white overflow-x-hidden">
      <div className="bg-black/40 absolute top-0 w-full z-30 border-b border-white/10 hidden md:block">
        <div className="container mx-auto flex justify-between items-center py-2 px-4 text-xs">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><Phone size={14} /> +92 321 410 6223</span>
            <span className="flex items-center gap-2"><Mail size={14} /> info@pakistantravelplaces.com</span>
          </div>
          <div className="flex items-center gap-4">
            <Facebook size={14} className="cursor-pointer" />
            <Twitter size={14} className="cursor-pointer" />
            <Instagram size={14} className="cursor-pointer" />
            <span className="flex items-center gap-1 border-l pl-4 border-white/30 cursor-pointer">
              <Lock size={14} /> Login
            </span>
          </div>
        </div>
      </div>
      <div 
        className="relative min-h-screen bg-cover bg-center flex flex-col"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1549880338-65ddcdfd017b')` }} 
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <Header/>
        <HeroSection/>
        <Booking/>
      </div>
    </div>
  );
};

export default PakistanTravelHero;