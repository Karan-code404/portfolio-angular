import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20">
      <div className="relative group overflow-hidden bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-3xl p-8 md:p-12 transition-all duration-500 hover:border-cyan-500/30">
        
        {/* Decorative corner glows */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/20 transition-all duration-500"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/20 transition-all duration-500"></div>

        <div className="max-w-4xl">
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-cyan-400 mb-3">
            01. Background
          </h2>
          <h3 className="text-4xl font-extrabold text-white mb-6 tracking-tight">
            About Me
          </h3>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light mb-6">
            I am a Full-Stack MERN Developer and AI Agent Engineer focused on building scalable, production-ready software. Using the MERN stack (MongoDB, Express.js, React, Node.js), I architect responsive web applications backed by reliable APIs and clean, modular frontend systems.
          </p>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light">
            Alongside full-stack engineering, I design and deploy autonomous AI agents, RAG pipelines, and LLM automation workflows using Python, FastAPI, and LangGraph—bridging modern web platforms with intelligent, retrieval-driven capabilities.
          </p>
        </div>
      </div>
    </section>
  );
}
