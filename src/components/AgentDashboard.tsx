import React, { useState } from "react";
import {
  Award,
  DollarSign,
  TrendingUp,
  Briefcase,
  Building2,
  FileText,
  CheckCircle2,
  Plus,
  ShieldCheck,
  User,
  Phone,
  Mail,
  MapPin,
  BookOpen,
  X,
  LogOut,
  Calendar,
  Layers,
  ArrowUpRight,
  ExternalLink,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { Agent, Property, SaleTransaction, Currency, AgentApplication } from "../types";
import { CURRENCIES, CITYSCAPE_SOP_AGREEMENT } from "../data/mockData";

interface AgentDashboardProps {
  userEmail?: string;
  agentEmail?: string;
  agentProfile?: Agent;
  agentApplication?: AgentApplication;
  isVerified?: boolean;
  properties: Property[];
  transactions: SaleTransaction[];
  currency?: Currency;
  onLogSaleTransaction?: (tx: SaleTransaction) => void;
  onSelectProperty?: (p: Property) => void;
  onOpenAgentSignup?: () => void;
  onLogout: () => void;
}

export const AgentDashboard: React.FC<AgentDashboardProps> = ({
  userEmail: userEmailProp,
  agentEmail,
  agentProfile,
  agentApplication,
  isVerified = false,
  properties,
  transactions,
  currency = "USD",
  onLogSaleTransaction,
  onSelectProperty,
  onOpenAgentSignup,
  onLogout,
}) => {
  const userEmail = agentEmail || userEmailProp || "agent@cityscape.com";
  const [showEmailPreviewModal, setShowEmailPreviewModal] = useState(false);

  const [activeSubTab, setActiveSubTab] = useState<
    "sales" | "properties" | "sop" | "analytics"
  >("sales");

  const [isLogSaleModalOpen, setIsLogSaleModalOpen] = useState(false);

  // New Sale Form State
  const [newPropTitle, setNewPropTitle] = useState("");
  const [newBuyerName, setNewBuyerName] = useState("");
  const [newPriceUSD, setNewPriceUSD] = useState<number>(50000);
  const [newCommissionRatePct, setNewCommissionRatePct] = useState<number>(5);
  const [newPaymentRef, setNewPaymentRef] = useState("");
  const [newClosingDate, setNewClosingDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [newStatus, setNewStatus] = useState<"Completed" | "Pending Escrow">(
    "Pending Escrow"
  );

  const currConfig = CURRENCIES[currency] || CURRENCIES.USD;

  const formatPrice = (usdAmount: number) => {
    const val = usdAmount * currConfig.rateFromUSD;
    return `${currConfig.symbol}${val.toLocaleString("en-US", {
      maximumFractionDigits: 0,
    })}`;
  };

  // Filter transactions for this agent (by email or agent name or id)
  const agentName = agentProfile?.name || "Victoria Sterling";
  const agentSplitPct = agentProfile?.commissionSplitPct || 70;

  const myTransactions = transactions.filter(
    (tx) =>
      tx.agentName.toLowerCase().includes(agentName.toLowerCase()) ||
      tx.agentId === agentProfile?.id ||
      userEmail.toLowerCase().includes(tx.agentName.toLowerCase().split(" ")[0])
  );

  // Fallback to all mock transactions if empty so agent sees sample data
  const displayedTransactions =
    myTransactions.length > 0 ? myTransactions : transactions;

  // Calculate Metrics
  const totalClosedVolumeUSD = displayedTransactions
    .filter((tx) => tx.status === "Completed")
    .reduce((sum, tx) => sum + tx.salePriceUSD, 0);

  const totalEarnedCommissionUSD = displayedTransactions
    .filter((tx) => tx.status === "Completed")
    .reduce((sum, tx) => sum + tx.agentCommissionUSD, 0);

  const pendingEscrowCommissionUSD = displayedTransactions
    .filter((tx) => tx.status === "Pending Escrow" || tx.status === "Under Contract")
    .reduce((sum, tx) => sum + tx.agentCommissionUSD, 0);

  // Filter properties assigned to this agent
  const myProperties = properties.filter(
    (p) => p.agentId === agentProfile?.id || p.agentId === "agent-1" || p.agentId === "agent-2"
  );

  const handleCreateSaleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPropTitle || !newBuyerName) return;

    const totalCommUSD = (newPriceUSD * newCommissionRatePct) / 100;
    const agentCommUSD = (totalCommUSD * agentSplitPct) / 100;
    const agencyNetUSD = totalCommUSD - agentCommUSD;

    const newTx: SaleTransaction = {
      id: `tx-${Date.now()}`,
      propertyTitle: newPropTitle,
      buyerName: newBuyerName,
      salePriceUSD: Number(newPriceUSD),
      commissionRatePct: Number(newCommissionRatePct),
      totalCommissionUSD: totalCommUSD,
      agentSplitPct: agentSplitPct,
      agentCommissionUSD: agentCommUSD,
      agencyNetUSD: agencyNetUSD,
      agentName: agentName,
      agentId: agentProfile?.id || "agent-2",
      closingDate: newClosingDate,
      status: newStatus,
      paymentReference: newPaymentRef || `CS-PAY-${Math.floor(100000 + Math.random() * 900000)}`,
    };

    onLogSaleTransaction(newTx);
    setIsLogSaleModalOpen(false);
    setNewPropTitle("");
    setNewBuyerName("");
  };

  if (!isVerified) {
    const isPending = agentApplication?.status === "Pending" || (!agentApplication && userEmail);
    const isRejected = agentApplication?.status === "Rejected";

    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8 animate-in fade-in duration-300">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xl space-y-6 text-center relative overflow-hidden">
          <div className="w-16 h-16 rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto shadow-sm">
            {isRejected ? (
              <AlertTriangle className="w-8 h-8 text-rose-600" />
            ) : (
              <Clock className="w-8 h-8 text-amber-600 animate-pulse" />
            )}
          </div>

          <div>
            <span className={`px-3.5 py-1 font-black text-[10px] rounded-full uppercase tracking-wider ${
              isRejected ? "bg-rose-100 text-rose-800" : "bg-amber-100 text-amber-800"
            }`}>
              {isRejected ? "Application Not Approved" : "Agent Verification Pending Admin Approval"}
            </span>

            <h2 className="text-2xl font-black text-slate-900 mt-3">
              {isRejected ? "Partner Application Status" : `Application Under Review (${agentApplication?.fullName || userEmail})`}
            </h2>

            <p className="text-xs text-slate-600 max-w-lg mx-auto mt-2 leading-relaxed">
              {isRejected
                ? agentApplication?.rejectionReason || "Your application was not approved at this time by the Executive Admin."
                : "Only verified agents approved by Admin (zeerocodes@gmail.com) can access active client transactions, deal logging, property listings, and commission splits."}
            </p>
          </div>

          {/* Verification Details Box */}
          {agentApplication && (
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-left text-xs space-y-2 max-w-lg mx-auto">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                <span className="font-extrabold text-slate-900">Application Reference:</span>
                <span className="font-mono font-bold text-blue-600">CS-AG-2026-{agentApplication.id.slice(-6)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Applicant:</span>
                <span className="font-bold text-slate-800">{agentApplication.fullName} ({agentApplication.email})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">SOP Compliance:</span>
                <span className="font-bold text-emerald-700">Signed ("{agentApplication.digitalSignature}")</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Submission Date:</span>
                <span className="text-slate-700">{agentApplication.submissionDate}</span>
              </div>
            </div>
          )}

          {/* Interactive Automated Email Acknowledgment Box */}
          <div className="bg-slate-950 text-slate-200 rounded-2xl p-6 border border-slate-800 text-left space-y-3 max-w-2xl mx-auto shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-black text-white">Automated Acknowledgment Email Receipt</span>
              </div>
              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-[10px] rounded-md">
                SENT TO APPLICANT
              </span>
            </div>

            <div className="space-y-1 text-xs text-slate-400 font-mono">
              <p><strong className="text-blue-300">From:</strong> Cityscape Recruitment Team &lt;recruitment@cityscape.com&gt;</p>
              <p><strong className="text-blue-300">To:</strong> {agentApplication?.email || userEmail}</p>
              <p><strong className="text-blue-300">Subject:</strong> [ACKNOWLEDGED] Partner Agent Application Received - Cityscape Real Estate</p>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
              <p>Dear <strong>{agentApplication?.fullName || "Applicant"}</strong>,</p>
              <p>
                Thank you for applying to the Cityscape Partner Agent Program. We have received your application and signed SOP Code of Conduct agreement.
              </p>
              <p>
                Your application is currently being reviewed by Executive Admin (<strong>zeerocodes@gmail.com</strong>). Standard review time is within 24 hours. Once approved, logging into this portal will immediately unlock your full Agent Dashboard.
              </p>
              <p className="text-[11px] text-slate-500 italic pt-1">
                Ref ID: CS-AG-2026 • Status: Pending Executive Review
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            {onOpenAgentSignup && (
              <button
                onClick={onOpenAgentSignup}
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-md cursor-pointer"
              >
                Submit / Update Application
              </button>
            )}
            <button
              onClick={onLogout}
              className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-all shadow-md cursor-pointer"
            >
              Log Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner & Profile Header */}
      <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={
                  agentProfile?.photo ||
                  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
                }
                alt={agentName}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-blue-500 shadow-md"
              />
              <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-2 border-slate-950 rounded-full flex items-center justify-center text-[10px]">
                ✓
              </span>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 bg-blue-500/20 text-blue-400 border border-blue-500/30 font-black text-[10px] rounded-md uppercase tracking-wider">
                  Verified Agent Portal
                </span>
                <span className="px-2.5 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 font-black text-[10px] rounded-md uppercase tracking-wider">
                  {agentSplitPct}% Agent Split
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mt-1 text-white flex items-center gap-2">
                <span>{agentName}</span>
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-1">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-blue-400" />
                  {userEmail}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  License: {agentProfile?.licenseNumber || "RE-CS-002"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsLogSaleModalOpen(true)}
              className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg hover:shadow-blue-600/30 flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Log Closed Deal / Sale</span>
            </button>

            <button
              onClick={onLogout}
              className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-rose-950/50 hover:border-rose-800/80 transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Closed Volume</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{formatPrice(totalClosedVolumeUSD)}</p>
          <p className="text-[10px] text-slate-500">Total transaction sales value</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Earned Commission</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-emerald-600">{formatPrice(totalEarnedCommissionUSD)}</p>
          <p className="text-[10px] text-emerald-700 font-semibold">{agentSplitPct}% net agent payout</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Pending Escrow</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-amber-600">{formatPrice(pendingEscrowCommissionUSD)}</p>
          <p className="text-[10px] text-amber-700 font-semibold">Under contract & escrow clearance</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Closed Deals</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-slate-900">{displayedTransactions.length}</p>
          <p className="text-[10px] text-slate-500">Verified sales agreements</p>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActiveSubTab("sales")}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeSubTab === "sales"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Sales & Commission History</span>
        </button>

        <button
          onClick={() => setActiveSubTab("properties")}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeSubTab === "properties"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>My Listings ({myProperties.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab("sop")}
          className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
            activeSubTab === "sop"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>SOP & Signed Agreement</span>
        </button>
      </div>

      {/* SUB-TAB 1: Sales & Commission History */}
      {activeSubTab === "sales" && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-900">Sales Transactions & Commission Breakdown</h3>
              <p className="text-xs text-slate-500">
                Track your gross sales, agency splits, and net cleared commission payouts.
              </p>
            </div>

            <button
              onClick={() => setIsLogSaleModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-500 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Log Deal</span>
            </button>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 font-extrabold uppercase border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Property Title</th>
                  <th className="p-3.5">Buyer</th>
                  <th className="p-3.5">Sale Price</th>
                  <th className="p-3.5">Total Comm ({5}%)</th>
                  <th className="p-3.5">Agent Net ({agentSplitPct}%)</th>
                  <th className="p-3.5">Date</th>
                  <th className="p-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {displayedTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5 font-bold text-slate-900">
                      <div>{tx.propertyTitle}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">{tx.paymentReference}</div>
                    </td>
                    <td className="p-3.5 text-slate-700 font-medium">{tx.buyerName}</td>
                    <td className="p-3.5 font-black text-slate-900">{formatPrice(tx.salePriceUSD)}</td>
                    <td className="p-3.5 font-bold text-slate-600">{formatPrice(tx.totalCommissionUSD)}</td>
                    <td className="p-3.5 font-black text-emerald-600 bg-emerald-50/50">
                      {formatPrice(tx.agentCommissionUSD)}
                    </td>
                    <td className="p-3.5 text-slate-500 font-medium">{tx.closingDate}</td>
                    <td className="p-3.5">
                      <span
                        className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                          tx.status === "Completed"
                            ? "bg-emerald-100 text-emerald-800"
                            : tx.status === "Pending Escrow" || tx.status === "Under Contract"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: My Assigned Listings */}
      {activeSubTab === "properties" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-slate-900">Assigned Properties ({myProperties.length})</h3>
            <p className="text-xs text-slate-500">Listings managed under your brokerage account</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myProperties.map((prop) => (
              <div key={prop.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all">
                <img src={prop.images[0]} alt={prop.title} className="w-full h-44 object-cover" />
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 bg-blue-50 text-blue-700 font-bold text-[10px] rounded-md">
                      {prop.type}
                    </span>
                    <span className="font-black text-slate-900 text-sm">{formatPrice(prop.priceUSD)}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm truncate">{prop.title}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{prop.address}, {prop.city}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: SOP & Agent Agreement */}
      {activeSubTab === "sop" && (
        <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 space-y-6 border border-slate-800 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="px-3 py-1 bg-amber-500/20 text-amber-400 font-black text-[10px] rounded-full uppercase tracking-wider">
                Signed Compliance Document
              </span>
              <h3 className="text-xl font-black text-white mt-1">
                {CITYSCAPE_SOP_AGREEMENT.title}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Digital Agreement on file for {agentName} ({userEmail})
              </p>
            </div>
            <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs rounded-xl flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Verified Signed Copy</span>
            </div>
          </div>

          <div className="space-y-4">
            {CITYSCAPE_SOP_AGREEMENT.sections.map((sec, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <h4 className="font-extrabold text-amber-300 text-sm">{sec.heading}</h4>
                <p className="text-slate-300 text-xs leading-relaxed">{sec.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Log Sale Modal */}
      {isLogSaleModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative my-auto space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-lg font-black text-slate-900">Log Closed Property Deal</h4>
              <button
                onClick={() => setIsLogSaleModalOpen(false)}
                className="p-1.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSaleSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Property Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. The Imperia Serviced Family Residence"
                  value={newPropTitle}
                  onChange={(e) => setNewPropTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:border-blue-600"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Buyer Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chief Adewale Sterling"
                  value={newBuyerName}
                  onChange={(e) => setNewBuyerName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Sale Price (USD)</label>
                  <input
                    type="number"
                    required
                    value={newPriceUSD}
                    onChange={(e) => setNewPriceUSD(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Comm Rate (%)</label>
                  <input
                    type="number"
                    step="0.5"
                    required
                    value={newCommissionRatePct}
                    onChange={(e) => setNewCommissionRatePct(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="p-3 bg-blue-50/80 rounded-xl border border-blue-200 space-y-1 text-slate-800">
                <div className="flex justify-between font-medium">
                  <span>Gross Commission (5%):</span>
                  <span className="font-bold">{formatPrice((newPriceUSD * newCommissionRatePct) / 100)}</span>
                </div>
                <div className="flex justify-between font-bold text-emerald-700">
                  <span>Your Net Commission ({agentSplitPct}%):</span>
                  <span>{formatPrice((newPriceUSD * newCommissionRatePct * agentSplitPct) / 10000)}</span>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Closing Date</label>
                <input
                  type="date"
                  required
                  value={newClosingDate}
                  onChange={(e) => setNewClosingDate(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:border-blue-600"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:border-blue-600"
                >
                  <option value="Pending Escrow">Pending Escrow</option>
                  <option value="Completed">Completed & Cleared</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsLogSaleModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700"
                >
                  Submit Deal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
