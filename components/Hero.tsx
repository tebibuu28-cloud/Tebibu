
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-zinc-950">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Gym Background" 
          className="w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-500/20">
            Welcome to the Elite Tribe
          </span>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase leading-none mb-6 tracking-tighter">
            Defy Your <span className="text-emerald-500">Limits.</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 mb-10 leading-relaxed font-medium">
            Join the most advanced fitness facility in the city. Professional trainers, 
            cutting-edge equipment, and a community dedicated to excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#pricing" 
              className="bg-emerald-500 hover:bg-emerald-400 text-black px-10 py-4 rounded-full font-black text-lg transition-all transform hover:scale-105 shadow-xl shadow-emerald-500/30 text-center"
            >
              START FREE TRIAL
            </a>
            <a 
              href="#features" 
              className="bg-zinc-800 hover:bg-zinc-700 text-white px-10 py-4 rounded-full font-black text-lg transition-all text-center border border-zinc-700"
            >
              EXPLORE CLASSES
            </a>
          </div>
        </div>
      </div>

      {/* Decorative side text */}
      <div className="hidden lg:block absolute -right-32 bottom-20 rotate-90 origin-bottom-right">
        <span className="text-[12rem] font-black text-zinc-900/50 select-none pointer-events-none uppercase italic">
          POWER
        </span>
      </div>
    </div>
  );
};

export default Hero;
