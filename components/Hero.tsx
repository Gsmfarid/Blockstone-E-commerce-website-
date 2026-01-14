
import React from 'react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center bg-zinc-950">
      <img 
        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
        alt="Black Stone Collection"
        className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105 animate-slow-zoom"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-white">
        <div className="overflow-hidden mb-4">
          <span className="text-[10px] font-bold tracking-[0.5em] uppercase block animate-slide-up">Establishment MMXXIV</span>
        </div>
        <h1 className="text-6xl md:text-9xl font-bold leading-[0.9] mb-8 animate-fade-in-up">
          PURE <br />
          <span className="serif italic font-normal text-zinc-400">Black Stone</span> <br />
          ESTHETICS
        </h1>
        <p className="text-zinc-400 max-w-lg text-lg mb-12 font-light leading-relaxed animate-fade-in delay-500">
          The intersection of architectural precision and wearable art. Discover the permanent collection of timeless apparel.
        </p>
        <div className="flex flex-wrap gap-6 animate-fade-in-up delay-700">
          <button 
            onClick={() => onNavigate('Men')}
            className="group relative px-10 py-5 bg-white text-zinc-900 font-bold uppercase tracking-[0.2em] text-[11px] overflow-hidden"
          >
            <span className="relative z-10">Explore Men</span>
            <div className="absolute inset-0 bg-zinc-200 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
          </button>
          <button 
            onClick={() => onNavigate('Women')}
            className="group px-10 py-5 border border-white/30 text-white font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-white hover:text-zinc-900 transition-all duration-500"
          >
            Explore Women
          </button>
        </div>
      </div>

      {/* Decorative vertical line */}
      <div className="absolute left-12 bottom-0 h-32 w-[1px] bg-white/20 hidden lg:block"></div>
      <div className="absolute right-12 bottom-12 rotate-90 text-[10px] tracking-[0.4em] uppercase text-white/40 hidden lg:block font-bold">
        Luxury Standard • Handcrafted
      </div>
    </div>
  );
};

export default Hero;
