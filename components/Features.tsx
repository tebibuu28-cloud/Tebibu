
import React from 'react';

const PROGRAMS = [
  {
    icon: 'fa-dumbbell',
    title: 'Strength Training',
    desc: 'Build raw power with our professional weightlifting equipment and guidance.'
  },
  {
    icon: 'fa-heartbeat',
    title: 'Cardio Elite',
    desc: 'Burn fat and improve endurance with state-of-the-art HIIT and cardio zones.'
  },
  {
    icon: 'fa-users',
    title: 'Group Classes',
    desc: 'Experience the energy of group workouts from Yoga to Cross-Training.'
  },
  {
    icon: 'fa-utensils',
    title: 'Nutrition Plans',
    desc: 'Get personalized meal plans designed to complement your training goals.'
  }
];

const Features: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-emerald-500 font-bold uppercase tracking-widest mb-2">Our Programs</h2>
        <h3 className="text-4xl md:text-5xl font-black italic uppercase">Build Your Best Self</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {PROGRAMS.map((p, idx) => (
          <div 
            key={idx} 
            className="group bg-zinc-900 border border-zinc-800 p-8 rounded-2xl hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:bg-emerald-500/10 transition-colors"></div>
            <div className="text-4xl text-emerald-500 mb-6 group-hover:scale-110 transition-transform origin-left">
              <i className={`fas ${p.icon}`}></i>
            </div>
            <h4 className="text-xl font-bold mb-4">{p.title}</h4>
            <p className="text-zinc-400 leading-relaxed">
              {p.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-20 relative rounded-3xl overflow-hidden aspect-video md:aspect-[21/9]">
        <img 
          src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop" 
          className="w-full h-full object-cover grayscale brightness-50" 
          alt="Gym Floor"
        />
        <div className="absolute inset-0 flex items-center justify-center text-center p-12">
          <div>
            <h4 className="text-3xl md:text-5xl font-black italic mb-6">READY TO SWEAT?</h4>
            <p className="max-w-xl mx-auto text-zinc-300 mb-8 font-medium">
              Join our weekly community challenges and push your limits with fellow members.
            </p>
            <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-emerald-500 hover:text-white transition-all">
              VIEW SCHEDULE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
