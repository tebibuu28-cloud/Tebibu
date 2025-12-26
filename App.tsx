
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import BMICalculator from './components/BMICalculator';
import Pricing from './components/Pricing';
import Trainers from './components/Trainers';
import Chatbot from './components/Chatbot';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500 selection:text-white">
      <Navbar />
      
      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="features" className="py-24 bg-zinc-900/50">
          <Features />
        </section>

        <section id="trainers" className="py-24">
          <Trainers />
        </section>

        <section id="bmi" className="py-24 bg-emerald-950/20">
          <BMICalculator />
        </section>

        <section id="pricing" className="py-24">
          <Pricing />
        </section>
      </main>

      <footer className="bg-zinc-900 py-12 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-black text-emerald-500 italic">IRONPULSE</h3>
            <p className="text-zinc-400">Pushing boundaries and redefining strength since 2010. Join the elite.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-zinc-400">
              <li><a href="#home" className="hover:text-emerald-500 transition-colors">Home</a></li>
              <li><a href="#features" className="hover:text-emerald-500 transition-colors">Programs</a></li>
              <li><a href="#trainers" className="hover:text-emerald-500 transition-colors">Trainers</a></li>
              <li><a href="#pricing" className="hover:text-emerald-500 transition-colors">Membership</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-zinc-400">
              <li>123 Power Lane, Gymtown</li>
              <li>contact@ironpulse.fit</li>
              <li>(555) 123-4567</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-emerald-500 transition-all"><i className="fab fa-instagram"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-emerald-500 transition-all"><i className="fab fa-twitter"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-emerald-500 transition-all"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-zinc-800 text-center text-zinc-500 text-sm">
          &copy; {new Date().getFullYear()} IronPulse Fitness. All rights reserved.
        </div>
      </footer>

      {/* Persistent AI Assistant */}
      <Chatbot />
    </div>
  );
};

export default App;
