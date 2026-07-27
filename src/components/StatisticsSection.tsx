import React from "react";
import { Building2, Users, Globe, DollarSign, Award } from "lucide-react";

export const StatisticsSection: React.FC = () => {
  const stats = [
    {
      icon: Building2,
      value: "1,250+",
      label: "Properties Listed",
      subText: "Mansions, Penthouses & Lands",
    },
    {
      icon: Users,
      value: "98.4%",
      label: "Client Retention",
      subText: "HNWIs & Investor Satisfaction",
    },
    {
      icon: Globe,
      value: "12+",
      label: "Global Hub Cities",
      subText: "Port Harcourt, Lagos, Abuja, London, Dubai",
    },
    {
      icon: DollarSign,
      value: "$850M+",
      label: "Transactions Closed",
      subText: "Total Portfolio Value Managed",
    },
    {
      icon: Award,
      value: "18+",
      label: "Years Experience",
      subText: "Pioneering Luxury Real Estate",
    },
  ];

  return (
    <section className="py-16 bg-slate-950 text-white relative overflow-hidden border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 text-center">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="space-y-2 p-4 rounded-2xl bg-slate-900/50 border border-slate-800/80">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                  {item.value}
                </div>
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                  {item.label}
                </div>
                <p className="text-[11px] text-slate-400">{item.subText}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
