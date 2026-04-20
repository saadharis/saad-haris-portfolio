"use client";
import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-8">
            14+ years bridging power systems engineering, enterprise analytics, and AI innovation.
          </h2>
          
          <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
            <p>
              I'm a Professional Engineer (P.Eng, PEO & APEGA) with a Master of Management Analytics 
              from Queen's University. My career spans high-voltage transmission line design, utility-grade 
              distribution planning, enterprise BI modernization, and now AI agent development.
            </p>
            
            <p>
              Currently, I run Amps & Volts Analytics Inc. — an AI Agency where I build production-grade 
              RAG agents, LLM-powered automation tools, and AI-powered SaaS applications. I don't build 
              demos; I build systems that handle real engineering standards, real data pipelines, and 
              real business workflows.
            </p>
            
            <p>
              At Inferifi LLC, I lead enterprise analytics modernization for Microsoft Solutions Partners, 
              delivering Azure-based platforms, Power BI solutions, and predictive ML models. I've reduced 
              distribution losses from 15% to 8.5%, cut outages by 15%, and enabled data-driven decisions 
              for 200+ stakeholders.
            </p>
            
            <p>
              My dual-track background — deep power systems engineering combined with cutting-edge AI/ML — 
              lets me solve problems that sit at the intersection of physical infrastructure and digital 
              intelligence. Whether it's grid modernization, enterprise BI, or agentic AI, I deliver 
              production-quality systems that work.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#1e3a5f]">14+</div>
              <div className="text-sm text-gray-500 mt-1">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#1e3a5f]">$100M+</div>
              <div className="text-sm text-gray-500 mt-1">Capital Programs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#1e3a5f]">P.Eng</div>
              <div className="text-sm text-gray-500 mt-1">PEO & APEGA</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#1e3a5f]">DP-600</div>
              <div className="text-sm text-gray-500 mt-1">Microsoft Certified</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
