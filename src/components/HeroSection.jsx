import { Phone } from "lucide-react"

const HeroSection = () => {
    return (
        <div className="relative z-10 flex-grow flex flex-col justify-center px-6 md:px-20 lg:px-32">
          <h3 className="text-lg md:text-2xl font-medium mb-2 uppercase">Open your eyes to</h3>
          <h1 className="text-5xl md:text-8xl font-black mb-2">SHANGRI LA</h1>
          <h2 className="text-3xl md:text-6xl font-bold mb-8">The hidden World</h2>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#66cc33] hover:scale-105 text-white px-10 py-4 rounded-full flex items-center justify-center gap-2 transition-all font-bold shadow-lg">
              <Phone size={20} fill="white" /> Call Now
            </button>
            <button className="bg-[#e6993d] hover:scale-105 text-white px-10 py-4 rounded-full flex items-center justify-center gap-2 transition-all font-bold shadow-lg">
              <span className="text-xl">💬</span> Whatsapp
            </button>
          </div>
        </div>
    )
}

export default HeroSection