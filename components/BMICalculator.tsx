
import React, { useState } from 'react';

const BMICalculator: React.FC = () => {
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<string>('');

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // cm to m
    if (w > 0 && h > 0) {
      const result = w / (h * h);
      setBmi(parseFloat(result.toFixed(1)));
      
      if (result < 18.5) setCategory('Underweight');
      else if (result < 25) setCategory('Normal weight');
      else if (result < 30) setCategory('Overweight');
      else setCategory('Obese');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-emerald-500 font-bold uppercase tracking-widest mb-2">Metrics Matter</h2>
        <h3 className="text-4xl md:text-5xl font-black italic uppercase mb-6 leading-tight">Calculate Your BMI</h3>
        <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
          The Body Mass Index (BMI) is a simple way to check if your weight is in a healthy proportion to your height. 
          Use this tool as a starting point for your fitness journey.
        </p>
        
        <form onSubmit={calculate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-500 uppercase">Weight (kg)</label>
              <input 
                type="number" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="e.g. 75"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-500 uppercase">Height (cm)</label>
              <input 
                type="number" 
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="e.g. 180"
                required
              />
            </div>
          </div>
          <button 
            type="submit" 
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-black py-4 rounded-xl transition-all shadow-lg shadow-emerald-500/20"
          >
            CALCULATE NOW
          </button>
        </form>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl flex flex-col items-center justify-center min-h-[400px] text-center relative overflow-hidden">
        {!bmi ? (
          <div className="opacity-50">
            <i className="fas fa-calculator text-6xl mb-4 text-emerald-500"></i>
            <p className="text-xl font-bold">Enter your details to see results</p>
          </div>
        ) : (
          <div className="animate-in zoom-in duration-500">
            <div className="text-zinc-500 uppercase font-bold text-sm mb-2">Your Result</div>
            <div className="text-8xl font-black italic text-emerald-500 mb-4">{bmi}</div>
            <div className={`text-2xl font-bold mb-6 px-6 py-2 rounded-full inline-block ${
              category === 'Normal weight' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {category}
            </div>
            <p className="text-zinc-400 max-w-sm mx-auto">
              {category === 'Normal weight' 
                ? "Excellent! Maintain this with balanced nutrition and consistent exercise." 
                : "A balanced diet and regular cardio/strength routine can help you reach your goals."}
            </p>
          </div>
        )}
        
        {/* Background Accent */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-zinc-800/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default BMICalculator;
