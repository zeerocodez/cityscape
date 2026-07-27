import React, { useState } from "react";
import {
  User,
  Heart,
  Eye,
  Calendar,
  FileText,
  Bell,
  Settings,
  Upload,
  LogOut,
  Building2,
  Trash2,
  CheckCircle2,
} from "lucide-react";
import { Property, Currency } from "../types";
import { MOCK_PROPERTIES } from "../data/mockData";
import { PropertyCard } from "./PropertyCard";

interface UserDashboardProps {
  userEmail?: string;
  savedPropertyIds: string[];
  onToggleSave: (id: string) => void;
  currency: Currency;
  onSelectProperty: (p: Property) => void;
  onOpenSchedule: (p: Property) => void;
  onLogout: () => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({
  userEmail,
  savedPropertyIds,
  onToggleSave,
  currency,
  onSelectProperty,
  onOpenSchedule,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<"saved" | "history" | "appointments" | "documents" | "profile">("saved");

  const savedProperties = MOCK_PROPERTIES.filter((p) =>
    savedPropertyIds.includes(p.id)
  );

  const [documents, setDocuments] = useState([
    { id: "doc-1", name: "Proof_of_Funds_Escrow.pdf", date: "2026-07-14", size: "2.4 MB", status: "Verified" },
    { id: "doc-2", name: "KYC_Passport_Identification.pdf", date: "2026-07-10", size: "1.1 MB", status: "Verified" },
  ]);

  const [docUploadSuccess, setDocUploadSuccess] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setDocuments((prev) => [
        ...prev,
        {
          id: `doc-${Date.now()}`,
          name: file.name,
          date: new Date().toISOString().split("T")[0],
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          status: "Under Review",
        },
      ]);
      setDocUploadSuccess(true);
      setTimeout(() => setDocUploadSuccess(false), 4000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      {/* User Header */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-slate-800">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-black shadow-lg">
            {userEmail ? userEmail[0].toUpperCase() : "U"}
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-400">
              Cityscape Client Member
            </span>
            <h1 className="text-2xl font-black text-white">
              {userEmail || "Private Investor Account"}
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Verified HNWI Portfolio Access • Priority VIP Concierge
            </p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="px-4 py-2.5 rounded-xl border border-slate-700 hover:border-rose-500 hover:bg-rose-500/10 text-rose-400 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Portal Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab("saved")}
          className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "saved"
              ? "bg-blue-600 text-white shadow-md"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>Saved Properties ({savedProperties.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("history")}
          className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "history"
              ? "bg-blue-600 text-white shadow-md"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <Eye className="w-4 h-4" />
          <span>Recently Viewed</span>
        </button>

        <button
          onClick={() => setActiveTab("appointments")}
          className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "appointments"
              ? "bg-blue-600 text-white shadow-md"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Inspection Requests</span>
        </button>

        <button
          onClick={() => setActiveTab("documents")}
          className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "documents"
              ? "bg-blue-600 text-white shadow-md"
              : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Document Vault</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "saved" && (
        <div className="space-y-6">
          {savedProperties.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
              <Heart className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900">No Saved Properties</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Click the heart icon on any property card across our listings to add them to your private shortlist.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedProperties.map((p) => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  currency={currency}
                  isSaved={true}
                  onToggleSave={onToggleSave}
                  isCompared={false}
                  onToggleCompare={() => {}}
                  onSelectProperty={onSelectProperty}
                  onOpenSchedule={onOpenSchedule}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "history" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_PROPERTIES.slice(0, 3).map((p) => (
            <PropertyCard
              key={p.id}
              property={p}
              currency={currency}
              isSaved={savedPropertyIds.includes(p.id)}
              onToggleSave={onToggleSave}
              isCompared={false}
              onToggleCompare={() => {}}
              onSelectProperty={onSelectProperty}
              onOpenSchedule={onOpenSchedule}
            />
          ))}
        </div>
      )}

      {activeTab === "appointments" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900">Scheduled Property Inspections</h3>
          <div className="divide-y divide-slate-100 text-xs">
            <div className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="font-extrabold text-blue-600 block text-sm">
                  The Imperia Waterfront Mansion
                </span>
                <p className="text-slate-500">Date: August 01, 2026 • 11:00 AM • In-Person Inspection</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 font-bold">
                Confirmed (APT-88291)
              </span>
            </div>
            <div className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="font-extrabold text-blue-600 block text-sm">
                  Cityscape Sky Tower Penthouse
                </span>
                <p className="text-slate-500">Date: August 05, 2026 • 02:00 PM • Virtual Live Tour</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-bold">
                Pending Confirmation
              </span>
            </div>
          </div>
        </div>
      )}

      {activeTab === "documents" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Encrypted Document Vault</h3>
              <p className="text-xs text-slate-500">
                Upload proof of funds, passports, or legal contracts securely for escrow verification.
              </p>
            </div>

            <label className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer shadow-sm">
              <Upload className="w-4 h-4" />
              <span>Upload Document</span>
              <input type="file" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          {docUploadSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Document uploaded to secure server for compliance audit.</span>
            </div>
          )}

          <div className="divide-y divide-slate-100 text-xs">
            {documents.map((doc) => (
              <div key={doc.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <div>
                    <span className="font-bold text-slate-900 block">{doc.name}</span>
                    <span className="text-slate-400">{doc.date} • {doc.size}</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-bold">
                  {doc.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
