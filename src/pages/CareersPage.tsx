import React from "react";
import { Briefcase, ArrowRight, CheckCircle2 } from "lucide-react";

export const CareersPage: React.FC = () => {
  const jobs = [
    {
      title: "Senior Luxury Real Estate Broker",
      location: "Lagos / Port Harcourt",
      type: "Full-time",
      dept: "Sales & Acquisitions",
    },
    {
      title: "Real Estate Legal Title Counsel",
      location: "Abuja FCT",
      type: "Full-time",
      dept: "Legal & Due Diligence",
    },
    {
      title: "PropTech Full Stack Engineer",
      location: "Remote / Lagos",
      type: "Full-time",
      dept: "Engineering",
    },
  ];

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
          Join Cityscape
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Build the Future of Luxury Real Estate
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          We are seeking world-class real estate professionals, legal scholars, and technologists to shape luxury property acquisitions.
        </p>
      </div>

      <div className="space-y-4">
        {jobs.map((j, idx) => (
          <div
            key={idx}
            className="p-6 bg-white rounded-3xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs hover:shadow-md transition-all"
          >
            <div>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{j.dept}</span>
              <h3 className="text-lg font-bold text-slate-900">{j.title}</h3>
              <p className="text-xs text-slate-500">{j.location} • {j.type}</p>
            </div>

            <a
              href="mailto:akracyakra@gmail.com?subject=Application%20for%20Position"
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition-colors flex items-center gap-1.5"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
