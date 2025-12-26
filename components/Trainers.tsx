
import React from 'react';
import { Trainer } from '../types';

const TRAINERS: Trainer[] = [
  {
    id: '1',
    name: 'Alex "Stone" Miller',
    specialty: 'Powerlifting Coach',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?q=80&w=2000&auto=format&fit=crop',
    bio: 'Former national powerlifting champion with 15+ years of experience.'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    specialty: 'HIIT & Mobility',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d17a47?q=80&w=2000&auto=format&fit=crop',
    bio: 'Yoga expert focused on metabolic conditioning and movement efficiency.'
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    specialty: 'Combat Sports',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
    bio: 'Pro MMA coach helping you build functional strength and discipline.'
  }
];

const Trainers: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-emerald-500 font-bold uppercase tracking-widest mb-2">Expert Team</h2>
          <h3 className="text-4xl md:text-5xl font-black italic uppercase leading-none">Meet Your Coaches</h3>
        </div>
        <button className="text-emerald-500 font-bold flex items-center gap-2 hover:gap-4 transition-all">
          VIEW ALL STAFF <i className="fas fa-arrow-right"></i>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TRAINERS.map((trainer) => (
          <div key={trainer.id} className="group cursor-pointer">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-6">
              <img 
                src={trainer.image} 
                alt={trainer.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60"></div>
              
              <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform">
                <div className="flex space-x-2">
                  <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors">
                    <i className="fab fa-twitter"></i>
                  </a>
                </div>
              </div>
            </div>
            <h4 className="text-2xl font-black italic uppercase mb-1">{trainer.name}</h4>
            <div className="text-emerald-500 font-bold text-sm uppercase tracking-wide mb-3">{trainer.specialty}</div>
            <p className="text-zinc-400 text-sm">{trainer.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trainers;
