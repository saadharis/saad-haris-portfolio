"use client";
import React from 'react';
import Link from 'next/link';
import resumeData from '@/data/resume_data.json';

const Experience = () => {
  // Show the 4 most recent/relevant experiences on the main page
  const featuredExperiences = resumeData.experience.slice(0, 4);

  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-16">
          Professional Journey
        </h2>
        
        <div className="space-y-12">
          {featuredExperiences.map((exp, index) => (
            <div key={index} className="grid md:grid-cols-4 gap-8">
              <div className="md:col-span-1">
                <div className="text-sm text-gray-500 font-mono">
                  {exp.period}
                </div>
              </div>
              <div className="md:col-span-3">
                <h3 className="text-xl font-semibold text-[#1e3a5f] mb-1">
                  {exp.role}
                </h3>
                <div className="text-gray-600 mb-4">
                  {exp.company} · {exp.companyType}
                </div>
                <ul className="space-y-3">
                  {exp.bullets.slice(0, 3).map((bullet, i) => (
                    <li key={i} className="text-gray-600 flex items-start gap-3">
                      <span className="text-gray-400 mt-1.5">–</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link 
            href="/resume" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1e3a5f] text-white rounded-lg font-medium hover:bg-[#2c5282] transition-colors"
          >
            View Full Resume
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Experience;
