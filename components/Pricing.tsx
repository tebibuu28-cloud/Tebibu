
import React from 'react';
import { PricingPlan } from '../types';

const PLANS: PricingPlan[] = [
  {
    name: 'Essential',
    price: '29',
    features: ['Standard Gym Access', 'Locker Room & Shower', '2 Group Classes/mo', 'Free WiFi']
  },
  {
    name: 'Elite',
    price: '59',
    features: ['24/7 Full Access', 'Unlimited Group Classes', 'Monthly Trainer Session', 'Pool & Sauna Access', 'IronPulse App Pro'],
    isPopular: true
  },
  {
    name: 'Legend',
    price: '99',
    features: ['VIP Priority Access', 'Weekly 1-on-1 Training', 'Custom Nutrition Plan', 'Guest Pass (2/mo)', 'Exclusive Recovery Zone']
  }
];

const Pricing: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-emerald-500 font-bold uppercase tracking-widest mb-2">Pricing Plans</h2>
        <h3 className="text-4xl md:text-5xl font-black italic uppercase">Choose Your Level</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PLANS.map((plan) => (
          <div 
            key={plan.name} 
            className={`relative flex flex-col p-8 rounded-3xl border ${
              plan.isPopular 
                ? 'bg-emerald-500 text-black border-emerald-400 shadow-2xl shadow-emerald-500/30 -translate-y-4' 
                : 'bg-zinc-900 text-white border-zinc-800'
            }`}
          >
            {plan.isPopular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg">
                Most Popular
              </span>
            )}
            
            <div className="mb-8">
              <h4 className="text-2xl font-black italic uppercase mb-4">{plan.name}</h4>
              <div className="flex items-baseline">
                <span className="text-4xl font-black">$</span>
                <span className="text-6xl font-black tracking-tighter">{plan.price}</span>
                <span className={`text-sm font-bold ml-2 ${plan.isPopular ? 'text-black/60' : 'text-zinc-500'}`}>/month</span>
              </div>
            </div>

            <ul className="flex-grow space-y-4 mb-10">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-center gap-3 font-medium">
                  <i className={`fas fa-check-circle ${plan.isPopular ? 'text-black' : 'text-emerald-500'}`}></i>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <button className={`w-full py-4 rounded-xl font-black text-lg transition-all ${
              plan.isPopular 
                ? 'bg-black text-emerald-500 hover:bg-zinc-900' 
                : 'bg-emerald-500 text-black hover:bg-emerald-400'
            }`}>
              GET STARTED
            </button>
          </div>
        ))}
      </div>
      
      <p className="text-center text-zinc-500 mt-12 text-sm">
        All plans include a 7-day money-back guarantee. Prices shown in USD.
      </p>
    </div>
  );
};

export default Pricing;
