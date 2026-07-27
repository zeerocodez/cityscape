import React from "react";
import {
  Home,
  Building,
  Key,
  ShieldCheck,
  Briefcase,
  FileText,
  DollarSign,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export const ServicesPage: React.FC = () => {
  const services = [
    {
      icon: Home,
      title: "Property Acquisition & Advisory",
      desc: "Tailored property search, price negotiations, and private title verification for luxury residential buyers.",
    },
    {
      icon: TrendingUp,
      title: "Prime Property Sales & Marketing",
      desc: "High-impact global marketing across target markets (Nigeria, UK, UAE) to secure top-tier buyers for your estate.",
    },
    {
      icon: Key,
      title: "Property & Facility Management",
      desc: "Comprehensive tenant screening, rent collection, facility maintenance, and asset preservation for landlords.",
    },
    {
      icon: ShieldCheck,
      title: "Legal Title Verification & Audit",
      desc: "In-depth due diligence inspecting Certificate of Occupancy (C of O), Governor's Consent, and land registry records.",
    },
    {
      icon: DollarSign,
      title: "Mortgage & Financial Advisory",
      desc: "Connecting buyers with premier banking institutions for low-interest luxury mortgage structuring.",
    },
    {
      icon: Building,
      title: "Joint Venture & Land Banking",
      desc: "Facilitating JV agreements between prime land owners and reputable real estate development consortiums.",
    },
    {
      icon: Briefcase,
      title: "Commercial Real Estate Leasing",
      desc: "Leasing prime office floors, retail malls, and industrial warehouses to corporate and multinational tenants.",
    },
    {
      icon: FileText,
      title: "Short Let & Hospitality Management",
      desc: "Furnishing and operating high-yield short-term rental apartments with hotel-grade concierge standards.",
    },
  ];

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
          Bespoke Solutions
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Comprehensive Real Estate Services
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          From luxury acquisitions and legal title audits to facility management and commercial leasing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all space-y-3 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">{s.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
