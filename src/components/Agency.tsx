"use client";
import React from 'react';

const Agency = () => {
  const offerings = [
    {
      title: "RAG-Based Domain Agents",
      description: "Production-grade retrieval-augmented generation agents that answer safety-critical domain queries with mandatory citation guardrails. Supports OpenAI, Anthropic, and Azure OpenAI with hybrid semantic + BM25 search.",
      price: "From $8,000"
    },
    {
      title: "AI-Powered Automation Workflows",
      description: "End-to-end agentic workflows using LLM APIs and Azure OpenAI for automated document processing, proposal generation, and multi-step business process orchestration — reducing manual effort by 60%+.",
      price: "From $5,000"
    },
    {
      title: "Enterprise BI & Analytics Modernization",
      description: "Migrating legacy reporting to Microsoft Fabric, Power BI, and Azure Synapse. Delivering real-time analytics dashboards, self-service reporting, and predictive analytics for enterprise decision-making.",
      price: "From $10,000"
    },
    {
      title: "AI-Powered SaaS Applications",
      description: "Full-stack AI applications built with Next.js, FastAPI, and cloud infrastructure (GCP/Azure). From receipt scanners to expense trackers — production-ready deployments with Docker containerization.",
      price: "From $15,000"
    },
    {
      title: "Predictive Analytics & ML Pipelines",
      description: "Custom machine learning models for demand forecasting, anomaly detection, predictive maintenance, and operational optimization. Built with Python, scikit-learn, and deployed on Azure Databricks.",
      price: "From $7,000"
    },
    {
      title: "AI Governance & Strategy Consulting",
      description: "Enterprise-wide AI governance frameworks, model evaluation suites, and responsible AI practices. We help organizations deploy AI safely and effectively with proper guardrails and monitoring.",
      price: "From $3,000"
    }
  ];

  const solutions = [
    "RAG-Based Engineering Standards Agent (CSA, IEEE, IEC compliance)",
    "AI-Powered Proposal Generation for EPCs (60% time reduction)",
    "Predictive Grid Reliability Analytics (15% outage reduction)",
    "Enterprise BI Modernization (50+ legacy reports migrated)",
    "CYME Distribution Loss Reduction (15% → 8.5% losses)",
    "AMI-Driven Grid Performance Optimization",
    "LLM-agnostic Multi-Model Orchestration Layer",
    "Hybrid Semantic + BM25 Search with Reranking"
  ];

  const techStack = [
    "RAG / LlamaIndex", "FastAPI", "Docker", "Next.js", "pgvector",
    "OpenAI", "Anthropic", "Azure OpenAI", "Microsoft Fabric", "Power BI",
    "Azure Synapse", "Databricks", "Python", "scikit-learn", "GCP",
    "Hybrid BM25 + Semantic Search", "LLM Orchestration"
  ];

  return (
    <section id="agency" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a5f] mb-6">
            Amps & Volts Analytics — AI Agency
          </h2>
          <p className="text-xl text-gray-600 mb-4">
            Industrial-grade AI for engineering and enterprise.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We don't just build demos; we build production systems. Founded by a P.Eng with 14+ years 
            in power systems engineering, enterprise analytics, and AI — we bring deep domain expertise 
            to every AI solution. Our RAG agents handle safety-critical engineering standards with 
            mandatory citation guardrails. Our automation workflows cut manual effort by 60%+. 
            Our BI platforms enable real-time decisions for 200+ stakeholders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {offerings.map((offering, index) => (
            <div key={index} className="p-6 bg-white rounded-xl border border-gray-200 hover:border-[#1e3a5f] transition-colors">
              <h3 className="text-lg font-semibold text-[#1e3a5f] mb-2">
                {offering.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {offering.description}
              </p>
              <div className="text-sm font-medium text-[#1e3a5f]">
                {offering.price}
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 bg-[#1e3a5f] rounded-2xl text-white mb-16">
          <h3 className="text-xl font-bold mb-4">
            Proven Solutions & Results
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {solutions.map((sol, i) => (
              <li key={i} className="flex items-start gap-3 text-blue-100">
                <svg className="w-5 h-5 text-blue-300 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {sol}
              </li>
            ))}
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-xl font-bold text-[#1e3a5f] mb-6">
            Technology Stack
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, i) => (
              <span 
                key={i} 
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Agency;
