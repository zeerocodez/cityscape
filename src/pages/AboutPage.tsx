import React from "react";
import { ShieldCheck, Award, Crown, Globe } from "lucide-react";
import { MOCK_AGENTS } from "../data/mockData";
import { CityscapeLogo } from "../components/CityscapeLogo";

export const AboutPage: React.FC = () => {
  const ceo = MOCK_AGENTS[0];

  const milestones = [
    { year: "2008", title: "Establishment in Port Harcourt", desc: "Founded with a vision to revolutionize high-end residential real estate acquisitions across the Niger Delta region." },
    { year: "2014", title: "Lagos & Abuja Expansion", desc: "Launched flagship offices in Victoria Island and Maitama, acquiring over $100M in prime development projects." },
    { year: "2020", title: "Global Private Advisory", desc: "Extended operations to London (Mayfair) and Dubai (Downtown & Palm Jumeirah) for HNWI portfolio diversification." },
    { year: "2026", title: "PropTech & AI Integration", desc: "Integrated Gemini 3.6 Flash AI Property Concierge and instant digital escrow verification for international clients." },
  ];

  return (
    <div className="space-y-16 py-12 max-w-7xl mx-auto px-4 sm:px-8">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
          Our Heritage & Vision
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Pioneering Luxury Real Estate Across West Africa & Beyond
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          CITYSCAPE LUXURY PROPERTIES is a premier full-service real estate advisory firm specializing in waterfront mansions, diplomatic estates, commercial towers, and land acquisitions.
        </p>
      </div>

      {/* Official Extracted Brand Logo Banner */}
      <CityscapeLogo variant="banner" showWebsite={true} />

      {/* CEO Profile Spotlight */}
      <div className="p-8 sm:p-12 rounded-3xl bg-slate-950 text-white grid grid-cols-1 md:grid-cols-3 gap-8 items-center shadow-2xl border border-slate-800">
        <div className="relative group overflow-hidden rounded-2xl border-2 border-amber-400">
          <img
            src={ceo.photo}
            alt={ceo.name}
            className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4">
            <h4 className="font-bold text-lg text-white">{ceo.name}</h4>
            <p className="text-xs text-amber-300 font-semibold">{ceo.position}</p>
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 bg-amber-950/80 px-2.5 py-1 rounded border border-amber-800">
            Founder & Chief Executive Officer
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            "We build trust through uncompromising legal integrity and architectural distinction."
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {ceo.bio} Under Akracy Akra’s leadership, Cityscape Luxury Properties has brokered over $850 Million in premier real estate acquisitions, earning the trust of international institutional funds, high-net-worth families, and diplomatic missions.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-amber-300">
            <span>Direct Phone: +234 8102889090</span>
            <span>•</span>
            <span>Email: akracyakra@gmail.com</span>
          </div>
        </div>
      </div>

      {/* Corporate Values */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900">Core Corporate Pillars</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2">
            <ShieldCheck className="w-8 h-8 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-base">100% Legal Rigor</h3>
            <p className="text-xs text-slate-500">
              Every property title undergoes stringent legal audit for Governor's Consent, Certificate of Occupancy (C of O), and freedom from encumbrances.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2">
            <Crown className="w-8 h-8 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-base">Bespoke Curation</h3>
            <p className="text-xs text-slate-500">
              We focus exclusively on high-tier architectural masterpieces that offer distinct aesthetic value and long-term capital preservation.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2">
            <Globe className="w-8 h-8 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-base">Global Reach</h3>
            <p className="text-xs text-slate-500">
              Seamlessly cross-border transactions linking clients across Port Harcourt, Benin City, Lagos, Abuja, London, and Dubai.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2">
            <Award className="w-8 h-8 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-base">Discreet Escrow</h3>
            <p className="text-xs text-slate-500">
              Private, confidential escrow and legal advisory protecting high-profile buyers, corporate entities, and investors.
            </p>
          </div>
        </div>
      </div>

      {/* Corporate Timeline */}
      <div className="bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-200 space-y-8">
        <h2 className="text-2xl font-bold text-slate-900 text-center">Milestones & History</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {milestones.map((m, idx) => (
            <div key={idx} className="p-5 bg-white rounded-2xl border border-slate-200/80 space-y-2 relative">
              <span className="text-2xl font-black text-blue-600">{m.year}</span>
              <h4 className="font-bold text-slate-900 text-sm">{m.title}</h4>
              <p className="text-xs text-slate-500">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
