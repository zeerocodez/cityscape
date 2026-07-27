import React from "react";
import {
  ShieldCheck,
  Award,
  DollarSign,
  Headphones,
  Lock,
  HeartHandshake,
  Building,
} from "lucide-react";

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "Verified Listings",
      desc: "Every property undergoes a 7-point legal verification for Certificate of Occupancy (C of O), Governor's Consent, and clear title.",
    },
    {
      icon: Award,
      title: "Elite Advisory Team",
      desc: "Led by CEO Akracy Akra, our senior partners bring 18+ years of high-net-worth property acquisition expertise.",
    },
    {
      icon: Lock,
      title: "Secure Transactions",
      desc: "Encrypted escrow processing and legal support guarantee maximum safety for international buyers and sellers.",
    },
    {
      icon: DollarSign,
      title: "Transparent Pricing",
      desc: "Zero hidden fees or surprise costs. Unmatched value and high capital appreciation across prime locations.",
    },
    {
      icon: Headphones,
      title: "24/7 VIP Support",
      desc: "Dedicated personal property consultants assigned to guide your acquisition from viewing to title handover.",
    },
    {
      icon: HeartHandshake,
      title: "Off-Market Access",
      desc: "Gain exclusive invitations to private waterfront mansions, diplomatic penthouses, and pre-launch developments.",
    },
  ];

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Uncompromising Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Choose Cityscape Luxury Properties
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We redefine real estate acquisitions through legal integrity, bespoke architecture, and white-glove advisory.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 space-y-4 hover:-translate-y-1 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
