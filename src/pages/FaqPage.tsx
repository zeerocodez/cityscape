import React, { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

export const FaqPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does CITYSCAPE verify property titles before listing?",
      a: "Every listing undergoes a rigorous 7-step legal audit by our in-house title lawyers. We verify the Certificate of Occupancy (C of O), Governor's Consent, Gazette status, and perform thorough land registry searches to ensure zero legal encumbrances.",
    },
    {
      q: "Can international or diaspora buyers acquire property through Cityscape?",
      a: "Yes. Over 40% of our portfolio acquisitions are completed for diaspora clients in the UK, US, and UAE. We offer virtual 3D live tours, encrypted document vault uploads, and secure bank escrow processing.",
    },
    {
      q: "What currencies are accepted for property purchases?",
      a: "We primarily list prices in Nigerian Naira (₦ NGN), and also accept payments in US Dollars ($ USD), British Pounds (£ GBP), and UAE Dirhams (AED), with real-time exchange rates provided at agreement signing.",
    },
    {
      q: "How can I schedule a private inspection with CEO Akracy Akra?",
      a: "For high-value property acquisitions (₦500M+), you can request a direct consultation or private site viewing by clicking 'Book Tour' on any listing or calling +234 8102889090.",
    },
  ];

  return (
    <div className="py-12 max-w-4xl mx-auto px-4 sm:px-8 space-y-12">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
          Got Questions?
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
          >
            <button
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <span>{faq.q}</span>
              {openIdx === idx ? (
                <ChevronUp className="w-5 h-5 text-blue-600 shrink-0" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
              )}
            </button>

            {openIdx === idx && (
              <div className="px-6 pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
