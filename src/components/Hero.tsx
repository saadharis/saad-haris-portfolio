"use client";
import React from 'react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#1e3a5f] mb-6 leading-tight">
            14+ years bridging power systems engineering, enterprise analytics, and AI.
            <br />
            <span className="text-[#4299e1]">I build systems that work.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl">
            I'm Saad Haris — P.Eng (PEO & APEGA), MMA from Queen's, and Microsoft Certified Fabric Engineer. 
            Founder of Amps & Volts Analytics AI Agency. I build production-grade RAG agents, AI-powered 
            automation workflows, and enterprise BI platforms that deliver measurable results.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href="#contact"
              className="px-6 py-3 bg-[#1e3a5f] text-white rounded-lg font-medium hover:bg-[#2c5282] transition-colors"
            >
              Book a Call
            </a>
            <a
              href="#agency"
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              See AI Services
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
            <span>Milton, ON</span>
            <span>·</span>
            <span>Remote across Canada & US</span>
            <span>·</span>
            <span>Fixed-fee quotes in 48h</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
