import React from "react";
import { Phone, Mail, MessageSquare, Star, Award, Building2 } from "lucide-react";
import { MOCK_AGENTS } from "../data/mockData";

export const AgentsPage: React.FC = () => {
  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
          Executive Leadership & Advisors
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Meet Our Senior Property Directors
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Our team of seasoned brokers and legal specialists are dedicated to delivering bespoke real estate solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {MOCK_AGENTS.map((agent) => (
          <div
            key={agent.id}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md flex flex-col sm:flex-row gap-6 hover:shadow-xl transition-all"
          >
            <img
              src={agent.photo}
              alt={agent.name}
              className="w-full sm:w-40 h-48 sm:h-auto rounded-2xl object-cover shrink-0 border-2 border-blue-600/30"
            />

            <div className="space-y-3 flex-1">
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest block">
                  {agent.position}
                </span>
                <h3 className="text-xl font-bold text-slate-900">{agent.name}</h3>
                <p className="text-xs text-slate-400 font-medium">Experience: {agent.experienceYears} Years</p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                {agent.bio}
              </p>

              <div className="flex items-center gap-4 text-xs font-bold text-slate-800 pt-1">
                <span>Listings: {agent.activeListingsCount}</span>
                <span>•</span>
                <span>Closed: {agent.totalTransactionsCount}</span>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <a
                  href={`tel:${agent.phone}`}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  <span>{agent.phone}</span>
                </a>

                <a
                  href={`https://wa.me/${agent.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
