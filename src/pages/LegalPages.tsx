import React from "react";
import { ShieldCheck, Lock, FileText } from "lucide-react";

export const LegalPages: React.FC = () => {
  return (
    <div className="py-12 max-w-4xl mx-auto px-4 sm:px-8 space-y-8 text-slate-800 text-xs sm:text-sm leading-relaxed">
      <div className="text-center space-y-2 border-b border-slate-200 pb-8">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
          Legal Framework
        </span>
        <h1 className="text-3xl font-black text-slate-900">
          Privacy Policy & Terms of Governance
        </h1>
        <p className="text-xs text-slate-500">Last updated: July 2026 • CITYSCAPE LUXURY PROPERTIES LTD</p>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-slate-200 space-y-6">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Lock className="w-5 h-5 text-blue-600" />
            <span>1. Client Confidentiality & Data Security</span>
          </h2>
          <p className="text-slate-600">
            CITYSCAPE LUXURY PROPERTIES respects client privacy. Personal information, financial proof of funds, and legal identification uploaded to our platform are stored on encrypted servers and shared strictly with verified escrow partners and title registry officials with explicit consent.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <span>2. Property Listing Accuracy & Verification</span>
          </h2>
          <p className="text-slate-600">
            While every effort is made to guarantee that prices, land dimensions, and title statuses are accurate at the time of publication, property availability and final contract pricing remain subject to seller approval and legal execution.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <span>3. Governing Law</span>
          </h2>
          <p className="text-slate-600">
            These terms and all property purchase agreements brokered through Cityscape Luxury Properties are governed by the Land Use Act and laws of the Federal Republic of Nigeria and applicable international real estate regulations.
          </p>
        </section>
      </div>
    </div>
  );
};
