"use client";
import React from 'react';
import Link from 'next/link';
import {
  Mail, Phone, MapPin, Calendar, Building2, GraduationCap,
  Award, ChevronLeft, Briefcase, Code, Users, Cpu, Zap, Globe
} from 'lucide-react';
import resumeData from '@/data/resume_data.json';

const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-lg font-bold tracking-tight text-[#1e3a5f]">
            SAAD HARIS
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-sm text-gray-600 hover:text-[#1e3a5f] transition-colors">
              Home
            </Link>
            <Link href="/resume" className="text-sm text-[#1e3a5f] font-medium">
              Resume
            </Link>
            <a
              href={`mailto:${resumeData.contact.email}`}
              className="text-sm px-4 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#2c5282] transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Header = () => (
  <header className="pt-24 pb-12 border-b border-gray-200">
    <div className="max-w-6xl mx-auto px-6">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1e3a5f] mb-8 transition-colors">
        <ChevronLeft size={16} />
        Back to Portfolio
      </Link>
      
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1e3a5f] mb-2">
            {resumeData.name}
          </h1>
          <p className="text-xl text-gray-600 mb-1">{resumeData.title}</p>
          <p className="text-sm text-gray-500">{resumeData.tagline}</p>
        </div>
        
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          <a href={`mailto:${resumeData.contact.email}`} className="flex items-center gap-2 hover:text-[#1e3a5f] transition-colors">
            <Mail size={16} />
            {resumeData.contact.email}
          </a>
          <span className="flex items-center gap-2">
            <Phone size={16} />
            {resumeData.contact.phone}
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={16} />
            {resumeData.contact.location}
          </span>
          <a href={resumeData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-[#1e3a5f] transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  </header>
);

const Summary = () => (
  <section className="py-12 border-b border-gray-200">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-2xl font-bold text-[#1e3a5f] mb-6">Professional Summary</h2>
      <div className="space-y-4 text-gray-700 leading-relaxed">
        {resumeData.summary.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </div>
  </section>
);

const ExperienceSection = () => (
  <section className="py-12 border-b border-gray-200">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-2xl font-bold text-[#1e3a5f] mb-8">Professional Experience</h2>
      
      <div className="space-y-10">
        {resumeData.experience.map((exp, index) => (
          <div key={index} className="group">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
              <div>
                <h3 className="text-xl font-semibold text-[#1e3a5f]">{exp.role}</h3>
                <div className="flex flex-wrap items-center gap-2 text-gray-600 mt-1">
                  <Building2 size={14} />
                  <span className="font-medium">{exp.company}</span>
                  <span className="text-gray-400">·</span>
                  <span className="text-sm">{exp.companyType}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-2 md:mt-0">
                <span className="flex items-center gap-1 text-sm text-gray-500">
                  <Calendar size={14} />
                  {exp.period}
                </span>
                <span className="text-sm text-gray-400">·</span>
                <span className="text-sm text-gray-500">{exp.location}</span>
              </div>
            </div>
            
            <ul className="space-y-2 mb-4">
              {exp.bullets.map((bullet, i) => (
                <li key={i} className="text-gray-600 flex items-start gap-3 text-sm leading-relaxed">
                  <span className="text-gray-400 mt-1.5">–</span>
                  {bullet}
                </li>
              ))}
            </ul>
            
            <div className="flex flex-wrap gap-2">
              {exp.skills.map((skill, i) => (
                <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const EducationSection = () => (
  <section className="py-12 border-b border-gray-200">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-2xl font-bold text-[#1e3a5f] mb-8">Education</h2>
      
      <div className="space-y-6">
        {resumeData.education.map((edu, index) => (
          <div key={index} className="flex flex-col md:flex-row md:items-start md:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-[#1e3a5f]">{edu.degree}</h3>
              <p className="text-gray-600">{edu.school}</p>
              {edu.location && <p className="text-sm text-gray-500 mt-1">{edu.location}</p>}
            </div>
            <div className="flex items-center gap-2 mt-2 md:mt-0">
              <GraduationCap size={16} className="text-[#1e3a5f]" />
              <span className="text-sm text-gray-500">{edu.year}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CertificationsSection = () => (
  <section className="py-12 border-b border-gray-200">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-2xl font-bold text-[#1e3a5f] mb-8">Certifications</h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        {resumeData.certifications.map((cert, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-start gap-3">
              <Award size={20} className="text-[#1e3a5f] mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-[#1e3a5f] text-sm">{cert.name}</h3>
                <p className="text-gray-600 text-sm">{cert.issuer}</p>
                <p className="text-gray-500 text-xs mt-1">
                  {cert.credential && <span className="font-mono bg-gray-200 px-2 py-0.5 rounded">{cert.credential}</span>}
                  {cert.credential && " · "}
                  {cert.year}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const SkillsSection = () => (
  <section className="py-12 border-b border-gray-200">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-2xl font-bold text-[#1e3a5f] mb-8">Technical Skills</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(resumeData.skills).map(([category, skills]) => (
          <div key={category} className="p-5 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="font-semibold text-[#1e3a5f] mb-3 text-sm">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <span key={i} className="px-2 py-1 bg-white text-gray-700 rounded text-xs border border-gray-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ProjectsSection = () => (
  <section className="py-12 border-b border-gray-200">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-2xl font-bold text-[#1e3a5f] mb-8">Key Projects</h2>
      
      <div className="space-y-6">
        {resumeData.projects.map((project, index) => (
          <div key={index} className="p-6 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
              <div>
                <h3 className="text-lg font-semibold text-[#1e3a5f]">{project.name}</h3>
                <p className="text-sm text-gray-600">{project.client}</p>
              </div>
              <span className="text-sm text-gray-500 mt-1 md:mt-0">{project.period}</span>
            </div>
            
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">{project.description}</p>
            
            <div className="flex flex-wrap gap-2">
              {project.skills.map((skill, i) => (
                <span key={i} className="px-2 py-1 bg-white text-gray-700 rounded text-xs border border-gray-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12">
    <div className="max-w-6xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-[#1e3a5f] font-semibold">{resumeData.name}</p>
          <p className="text-sm text-gray-500">{resumeData.title}</p>
        </div>
        
        <div className="flex items-center gap-6 text-sm text-gray-500">
          <a href={`mailto:${resumeData.contact.email}`} className="hover:text-[#1e3a5f] transition-colors">
            {resumeData.contact.email}
          </a>
          <a href={resumeData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#1e3a5f] transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
      
      <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} {resumeData.name}. All rights reserved.
      </div>
    </div>
  </footer>
);

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Header />
      <main>
        <Summary />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <SkillsSection />
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}
