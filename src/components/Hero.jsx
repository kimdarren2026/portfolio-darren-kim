import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <p className="text-blue-400 font-medium tracking-wide mb-4 uppercase text-sm">Hello, I'm</p>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
          Darren Kim
        </h1>
        <h2 className="text-2xl md:text-4xl text-slate-300 font-light mb-8 max-w-3xl mx-auto leading-tight">
          <span className="text-gradient font-bold">Fullstack Developer</span> &middot; AI Engineer &middot; Mobile Developer
        </h2>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          A fresh graduate from D3 Teknik Telekomunikasi passionate about building innovative software solutions, from scalable web apps to intelligent AI systems and embedded IoT.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <a href="#projects" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full transition-all hover:shadow-lg hover:shadow-blue-500/30 w-full sm:w-auto">
            View My Work
          </a>
          <a href="#contact" className="px-8 py-4 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white font-medium rounded-full transition-all w-full sm:w-auto">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
