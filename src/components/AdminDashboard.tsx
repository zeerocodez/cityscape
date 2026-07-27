import React, { useState, useEffect } from "react";
import {
  Building2,
  Plus,
  Trash2,
  Edit,
  CheckCircle,
  BarChart3,
  Users,
  MessageSquare,
  FileSpreadsheet,
  Star,
  Search,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  Award,
  Wallet,
  ArrowUpRight,
  Receipt,
  PieChart as PieChartIcon,
  Filter,
  X,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
  Legend,
} from "recharts";
import { Property, Currency, SaleTransaction, AgentApplication } from "../types";
import { MOCK_PROPERTIES, MOCK_AGENTS, MOCK_SALES_TRANSACTIONS, MOCK_AGENT_APPLICATIONS, CITYSCAPE_SOP_AGREEMENT } from "../data/mockData";
import { formatPrice } from "../utils/formatters";

interface AdminDashboardProps {
  currency: Currency;
  onSelectProperty: (p: Property) => void;
  properties?: Property[];
  onAddProperty?: (p: Property) => void;
  onUpdateProperty?: (p: Property) => void;
  onDeleteProperty?: (id: string) => void;
  onToggleFeatured?: (id: string) => void;
  agentApplications?: AgentApplication[];
  onApproveApplication?: (appId: string, splitPct: number) => void;
  onRejectApplication?: (appId: string, reason: string) => void;
  onLogout?: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currency,
  onSelectProperty,
  properties: propertiesProp,
  onAddProperty: onAddPropertyProp,
  onUpdateProperty: onUpdatePropertyProp,
  onDeleteProperty: onDeletePropertyProp,
  onToggleFeatured: onToggleFeaturedProp,
  agentApplications: agentApplicationsProp,
  onApproveApplication: onApproveApplicationProp,
  onRejectApplication: onRejectApplicationProp,
  onLogout,
}) => {
  const [properties, setProperties] = useState<Property[]>(
    propertiesProp && propertiesProp.length > 0 ? propertiesProp : MOCK_PROPERTIES
  );

  useEffect(() => {
    if (propertiesProp) {
      setProperties(propertiesProp);
    }
  }, [propertiesProp]);

  // Agent Applications State
  const [applications, setApplications] = useState<AgentApplication[]>(
    agentApplicationsProp || MOCK_AGENT_APPLICATIONS
  );

  useEffect(() => {
    if (agentApplicationsProp) {
      setApplications(agentApplicationsProp);
    }
  }, [agentApplicationsProp]);

  const [selectedAppForModal, setSelectedAppForModal] = useState<AgentApplication | null>(null);
  const [customSplitPct, setCustomSplitPct] = useState<number>(70);
  const [rejectionReasonInput, setRejectionReasonInput] = useState("");

  const [transactions, setTransactions] = useState<SaleTransaction[]>(MOCK_SALES_TRANSACTIONS);
  const [activeTab, setActiveTab] = useState<"overview" | "sales" | "inquiries" | "agents" | "onboarding">("onboarding");

  const [searchQuery, setSearchQuery] = useState("");
  const [salesSearchQuery, setSalesSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showRecordSaleModal, setShowRecordSaleModal] = useState(false);

  // Form State for New Property Listing
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState(50000);
  const [newType, setNewType] = useState("House");
  const [newStatus, setNewStatus] = useState("For Sale");
  const [newCity, setNewCity] = useState("Lagos");
  const [newAddress, setNewAddress] = useState("");
  const [newBeds, setNewBeds] = useState(4);
  const [newBaths, setNewBaths] = useState(4);
  const [newSqft, setNewSqft] = useState(3200);

  // Form State for Editing Property Listing
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editPrice, setEditPrice] = useState<number>(50000);
  const [editType, setEditType] = useState<string>("House");
  const [editCategory, setEditCategory] = useState<string>("Houses");
  const [editStatus, setEditStatus] = useState<string>("For Sale");
  const [editCity, setEditCity] = useState<string>("Lagos");
  const [editAddress, setEditAddress] = useState<string>("");
  const [editBeds, setEditBeds] = useState<number>(4);
  const [editBaths, setEditBaths] = useState<number>(4);
  const [editGarages, setEditGarages] = useState<number>(2);
  const [editBuildingSqft, setEditBuildingSqft] = useState<number>(3000);
  const [editLandSqft, setEditLandSqft] = useState<number>(4500);
  const [editYearBuilt, setEditYearBuilt] = useState<number>(2026);
  const [editDescription, setEditDescription] = useState<string>("");
  const [editImages, setEditImages] = useState<string>("");
  const [editFeatures, setEditFeatures] = useState<string>("");
  const [editAmenities, setEditAmenities] = useState<string>("");
  const [editIsFeatured, setEditIsFeatured] = useState<boolean>(false);

  // Form State for Record Sale / Deal
  const [salePropTitle, setSalePropTitle] = useState(MOCK_PROPERTIES[0]?.title || "");
  const [saleBuyer, setSaleBuyer] = useState("");
  const [salePriceUSD, setSalePriceUSD] = useState(65000);
  const [saleCommRate, setSaleCommRate] = useState(5); // 5%
  const [saleAgentSplit, setSaleAgentSplit] = useState(70); // 70% to agent, 30% agency
  const [saleAgentName, setSaleAgentName] = useState(MOCK_AGENTS[0]?.name || "Engr. Akracy Akra");
  const [saleClosingDate, setSaleClosingDate] = useState(new Date().toISOString().split("T")[0]);
  const [saleStatus, setSaleStatus] = useState<"Completed" | "Pending Escrow" | "Under Contract">("Completed");

  const pendingAppsCount = applications.filter((a) => a.status === "Pending").length;

  const handleApproveApp = (appId: string, split: number) => {
    if (onApproveApplicationProp) {
      onApproveApplicationProp(appId, split);
    } else {
      setApplications((prev) =>
        prev.map((a) =>
          a.id === appId
            ? { ...a, status: "Approved", commissionSplitPct: split }
            : a
        )
      );
    }
    setSelectedAppForModal(null);
  };

  const handleRejectApp = (appId: string, reason: string) => {
    if (onRejectApplicationProp) {
      onRejectApplicationProp(appId, reason);
    } else {
      setApplications((prev) =>
        prev.map((a) =>
          a.id === appId
            ? { ...a, status: "Rejected", rejectionReason: reason }
            : a
        )
      );
    }
    setSelectedAppForModal(null);
  };

  // Calculations for Portfolio Valuation
  const totalValuationUSD = properties.reduce((acc, p) => acc + p.priceUSD, 0);

  // Calculations for Sales & Commissions Tracker
  const completedTx = transactions.filter((t) => t.status === "Completed");
  const totalSalesRevenueUSD = completedTx.reduce((acc, t) => acc + t.salePriceUSD, 0);
  const totalCommissionEarnedUSD = completedTx.reduce((acc, t) => acc + t.totalCommissionUSD, 0);
  const totalAgencyNetUSD = completedTx.reduce((acc, t) => acc + t.agencyNetUSD, 0);
  const totalAgentPayoutsUSD = completedTx.reduce((acc, t) => acc + t.agentCommissionUSD, 0);

  const pendingTx = transactions.filter((t) => t.status === "Pending Escrow" || t.status === "Under Contract");
  const pendingCommissionUSD = pendingTx.reduce((acc, t) => acc + t.totalCommissionUSD, 0);

  // Monthly Sales Chart Data
  const chartData = [
    { month: "May 2026", Volume: 103200, Commission: 5160, AgencyNet: 1794.5 },
    { month: "Jun 2026", Volume: 118400, Commission: 5920, AgencyNet: 2228.25 },
    { month: "Jul 2026", Volume: 312000, Commission: 15130, AgencyNet: 4890.25 },
  ];

  // Agent Performance Leaderboard Data
  const agentPerformance = MOCK_AGENTS.map((agent) => {
    const agentTx = completedTx.filter((t) => t.agentName === agent.name || t.agentId === agent.id);
    const agentSalesVolumeUSD = agentTx.reduce((acc, t) => acc + t.salePriceUSD, 0);
    const agentEarnedCommUSD = agentTx.reduce((acc, t) => acc + t.agentCommissionUSD, 0);
    return {
      agent,
      dealsCount: agentTx.length,
      salesVolumeUSD: agentSalesVolumeUSD,
      earnedCommUSD: agentEarnedCommUSD,
    };
  });

  const handleDeleteProperty = (id: string) => {
    if (confirm("Are you sure you want to delete this property listing?")) {
      setProperties((prev) => prev.filter((p) => p.id !== id));
      if (onDeletePropertyProp) {
        onDeletePropertyProp(id);
      }
    }
  };

  const handleToggleFeatured = (id: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isFeatured: !p.isFeatured } : p))
    );
    if (onToggleFeaturedProp) {
      onToggleFeaturedProp(id);
    }
  };

  const handleOpenEditModal = (p: Property) => {
    setEditingProperty(p);
    setEditTitle(p.title);
    setEditPrice(p.priceUSD);
    setEditType(p.type);
    setEditCategory(p.category || "Houses");
    setEditStatus(p.status);
    setEditCity(p.city);
    setEditAddress(p.address);
    setEditBeds(p.bedrooms);
    setEditBaths(p.bathrooms);
    setEditGarages(p.garages || 2);
    setEditBuildingSqft(p.buildingSizeSqft || 3000);
    setEditLandSqft(p.landSizeSqft || 4500);
    setEditYearBuilt(p.yearBuilt || 2026);
    setEditDescription(p.description);
    setEditImages(p.images ? p.images.join("\n") : "");
    setEditFeatures(p.features ? p.features.join(", ") : "");
    setEditAmenities(p.amenities ? p.amenities.join(", ") : "");
    setEditIsFeatured(p.isFeatured);
  };

  const handleSaveEditProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProperty) return;

    const parsedImages = editImages
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedFeatures = editFeatures
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedAmenities = editAmenities
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const updatedProp: Property = {
      ...editingProperty,
      title: editTitle || editingProperty.title,
      priceUSD: Number(editPrice) || editingProperty.priceUSD,
      type: editType as any,
      category: editCategory as any,
      status: editStatus as any,
      city: editCity || editingProperty.city,
      address: editAddress || editingProperty.address,
      bedrooms: Number(editBeds),
      bathrooms: Number(editBaths),
      garages: Number(editGarages),
      buildingSizeSqft: Number(editBuildingSqft),
      landSizeSqft: Number(editLandSqft),
      yearBuilt: Number(editYearBuilt),
      description: editDescription || editingProperty.description,
      images: parsedImages.length > 0 ? parsedImages : editingProperty.images,
      features: parsedFeatures.length > 0 ? parsedFeatures : editingProperty.features,
      amenities: parsedAmenities.length > 0 ? parsedAmenities : editingProperty.amenities,
      isFeatured: editIsFeatured,
    };

    setProperties((prev) =>
      prev.map((p) => (p.id === updatedProp.id ? updatedProp : p))
    );

    if (onUpdatePropertyProp) {
      onUpdatePropertyProp(updatedProp);
    }

    setEditingProperty(null);
  };

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    const newProp: Property = {
      id: `prop-${Date.now()}`,
      title: newTitle || "Cityscape Modern Residence",
      description: "A masterfully designed residence featuring premium architectural finishes, solar power backup, smart security, and high-yielding investment potential.",
      priceUSD: Number(newPrice),
      status: newStatus as any,
      type: newType as any,
      category: "Houses",
      bedrooms: Number(newBeds),
      bathrooms: Number(newBaths),
      garages: 2,
      landSizeSqft: Number(newSqft) * 1.5,
      buildingSizeSqft: Number(newSqft),
      yearBuilt: 2026,
      address: newAddress || "Prime Residential Corridor",
      city: newCity,
      stateRegion: `${newCity} Region`,
      country: "Nigeria",
      lat: 6.45,
      lng: 3.43,
      features: ["Swimming Pool", "24/7 Smart Security", "Solar Backup"],
      amenities: ["Swimming Pool", "Security System", "Gym", "Air Conditioning"],
      images: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
      ],
      agentId: "agent-1",
      isFeatured: true,
      createdDate: new Date().toISOString().split("T")[0],
      rating: 5.0,
      reviewsCount: 1,
      viewsCount: 120,
    };

    setProperties((prev) => [newProp, ...prev]);
    if (onAddPropertyProp) {
      onAddPropertyProp(newProp);
    }
    setShowAddModal(false);
    setNewTitle("");
    setNewAddress("");
  };

  const handleRecordSale = (e: React.FormEvent) => {
    e.preventDefault();
    const priceUSD = Number(salePriceUSD);
    const commPct = Number(saleCommRate);
    const splitPct = Number(saleAgentSplit);

    const totalCommUSD = (priceUSD * commPct) / 100;
    const agentCommUSD = (totalCommUSD * splitPct) / 100;
    const agencyNetUSD = totalCommUSD - agentCommUSD;

    const matchedAgent = MOCK_AGENTS.find((a) => a.name === saleAgentName);

    const newTx: SaleTransaction = {
      id: `tx-${Date.now().toString().slice(-4)}`,
      propertyTitle: salePropTitle || "Cityscape Residence",
      buyerName: saleBuyer || "Valued Private Client",
      salePriceUSD: priceUSD,
      commissionRatePct: commPct,
      totalCommissionUSD: totalCommUSD,
      agentSplitPct: splitPct,
      agentCommissionUSD: agentCommUSD,
      agencyNetUSD: agencyNetUSD,
      agentName: saleAgentName,
      agentId: matchedAgent?.id || "agent-1",
      closingDate: saleClosingDate,
      status: saleStatus,
      paymentReference: `CS-PAY-${Math.floor(100000 + Math.random() * 900000)}`,
    };

    setTransactions((prev) => [newTx, ...prev]);
    setShowRecordSaleModal(false);
    setSaleBuyer("");
  };

  const exportPropertiesCSV = () => {
    const headers = ["ID", "Title", "Price_USD", "City", "Type", "Status", "Bedrooms", "Bathrooms"];
    const rows = properties.map((p) => [
      p.id,
      `"${p.title}"`,
      p.priceUSD,
      p.city,
      p.type,
      p.status,
      p.bedrooms,
      p.bathrooms,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Cityscape_Properties_Inventory_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportSalesCSV = () => {
    const headers = [
      "Tx_ID",
      "Property_Title",
      "Buyer_Name",
      "Sale_Price_USD",
      "Commission_Rate_%",
      "Total_Commission_USD",
      "Agent_Split_%",
      "Agent_Payout_USD",
      "Agency_Net_USD",
      "Agent_Name",
      "Closing_Date",
      "Status",
      "Payment_Ref",
    ];
    const rows = transactions.map((t) => [
      t.id,
      `"${t.propertyTitle}"`,
      `"${t.buyerName}"`,
      t.salePriceUSD,
      t.commissionRatePct,
      t.totalCommissionUSD,
      t.agentSplitPct,
      t.agentCommissionUSD,
      t.agencyNetUSD,
      `"${t.agentName}"`,
      t.closingDate,
      t.status,
      t.paymentReference || "N/A",
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Cityscape_Sales_Commissions_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredProps = properties.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      t.propertyTitle.toLowerCase().includes(salesSearchQuery.toLowerCase()) ||
      t.buyerName.toLowerCase().includes(salesSearchQuery.toLowerCase()) ||
      t.agentName.toLowerCase().includes(salesSearchQuery.toLowerCase());

    const matchesStatus = statusFilter === "All" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      {/* Admin Title Bar */}
      <div className="p-8 rounded-3xl bg-slate-950 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl border border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-400 bg-blue-950/80 px-2.5 py-1 rounded-full border border-blue-800/50 flex items-center gap-1.5">
              <span>Admin: zeerocodes@gmail.com</span>
            </span>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800/50 flex items-center gap-1.5">
              <svg className="w-3 h-3" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Google Auth Verified</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-2">
            CITYSCAPE Admin Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real estate sales performance tracker, commission splits, lead pipeline & inventory management
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowRecordSaleModal(true)}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/30"
          >
            <Receipt className="w-4 h-4" />
            <span>Record Closed Deal</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-blue-600/30"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Listing</span>
          </button>

          {onLogout && (
            <button
              onClick={onLogout}
              className="px-4 py-2.5 rounded-xl border border-rose-800/80 bg-rose-950/60 hover:bg-rose-900 text-rose-300 hover:text-white text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer shadow-md"
              title="Sign Out of Admin"
            >
              <LogOut className="w-4 h-4 text-rose-400" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Executive Summary Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Total Closed Sales</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="text-2xl font-black text-slate-900 block">
            {formatPrice(totalSalesRevenueUSD, currency)}
          </span>
          <span className="text-[10px] text-emerald-600 font-bold block">
            {completedTx.length} Completed Deals
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Total Commissions</span>
            <Wallet className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-2xl font-black text-slate-900 block">
            {formatPrice(totalCommissionEarnedUSD, currency)}
          </span>
          <span className="text-[10px] text-slate-500 block">
            Agency Net: <strong className="text-slate-900">{formatPrice(totalAgencyNetUSD, currency)}</strong>
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Pending Escrow</span>
            <Receipt className="w-4 h-4 text-amber-600" />
          </div>
          <span className="text-2xl font-black text-amber-600 block">
            {formatPrice(pendingCommissionUSD, currency)}
          </span>
          <span className="text-[10px] text-slate-400 block">
            {pendingTx.length} Deals in Pipeline
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold">Portfolio Valuation</span>
            <Building2 className="w-4 h-4 text-purple-600" />
          </div>
          <span className="text-2xl font-black text-slate-900 block">
            {formatPrice(totalValuationUSD, currency)}
          </span>
          <span className="text-[10px] text-slate-400 block">
            {properties.length} Active Listings
          </span>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab("onboarding")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === "onboarding"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Award className="w-4 h-4 text-emerald-400" />
          <span>Agent Applications & Onboarding</span>
          {pendingAppsCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] animate-pulse">
              {pendingAppsCount} Pending
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab("sales")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === "sales"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span>Sales & Commissions Tracker ({transactions.length})</span>
        </button>
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === "overview"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Building2 className="w-4 h-4 text-blue-400" />
          <span>Property Listings ({properties.length})</span>
        </button>
        <button
          onClick={() => setActiveTab("inquiries")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === "inquiries"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <MessageSquare className="w-4 h-4 text-indigo-400" />
          <span>Client Inquiries (142)</span>
        </button>
        <button
          onClick={() => setActiveTab("agents")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === "agents"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Users className="w-4 h-4 text-amber-400" />
          <span>Agents & Advisors ({MOCK_AGENTS.length})</span>
        </button>
      </div>

      {/* TAB 0: Agent Applications & Onboarding */}
      {activeTab === "onboarding" && (
        <div className="space-y-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-extrabold text-[10px] uppercase tracking-wider">
                  Admin Onboarding Portal
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-1">
                  Agent Applications & SOP Compliance Review
                </h3>
                <p className="text-xs text-slate-500">
                  Review new agent signups, verify real estate licenses, inspect signed SOP code of conduct, and assign custom commission splits.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 bg-slate-900 text-white font-black text-xs rounded-xl flex items-center gap-1.5">
                  <span>{pendingAppsCount} Pending Review</span>
                </span>
              </div>
            </div>

            {/* Pending Applications List */}
            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Pending Agent Signup Requests ({pendingAppsCount})
              </h4>

              {pendingAppsCount === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-slate-500 space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                  <p className="text-xs font-bold text-slate-700">All agent applications are reviewed!</p>
                  <p className="text-[11px] text-slate-400">New agents who sign up from the home page or navbar will appear here automatically.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {applications
                    .filter((a) => a.status === "Pending")
                    .map((app) => (
                      <div
                        key={app.id}
                        className="bg-white border-2 border-slate-200 hover:border-blue-500 rounded-2xl p-5 shadow-xs transition-all space-y-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={
                                app.photoUrl ||
                                "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300"
                              }
                              alt={app.fullName}
                              className="w-12 h-12 rounded-2xl object-cover border border-slate-200 shrink-0"
                            />
                            <div>
                              <h5 className="font-extrabold text-slate-900 text-sm">
                                {app.fullName}
                              </h5>
                              <p className="text-xs text-slate-500">{app.email}</p>
                              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md inline-block mt-0.5">
                                {app.agencyOrBrokerage || "Independent"} • {app.experienceYears} Yrs Exp
                              </span>
                            </div>
                          </div>

                          <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px] uppercase tracking-wider shrink-0">
                            Pending
                          </span>
                        </div>

                        <div className="p-3 bg-slate-50 rounded-xl space-y-1.5 text-xs text-slate-700 border border-slate-100">
                          <div className="flex justify-between">
                            <span className="text-slate-500">License #:</span>
                            <span className="font-bold text-slate-900">{app.licenseNumber}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Specialty:</span>
                            <span className="font-medium text-slate-800">{app.specialty}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">SOP Agreement:</span>
                            <span className="font-bold text-emerald-700 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              Signed ("{app.digitalSignature}")
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <button
                            onClick={() => {
                              setSelectedAppForModal(app);
                              setCustomSplitPct(app.commissionSplitPct || 70);
                            }}
                            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <ShieldCheck className="w-4 h-4" />
                            <span>Review & Onboard Candidate</span>
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Approved / Onboarded Agents Section */}
            <div className="pt-6 border-t border-slate-200 space-y-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Approved & Onboarded Agents Network ({applications.filter((a) => a.status === "Approved").length})
              </h4>

              <div className="overflow-x-auto border border-slate-200 rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 font-extrabold uppercase border-b border-slate-200">
                    <tr>
                      <th className="p-3.5">Agent Candidate</th>
                      <th className="p-3.5">License #</th>
                      <th className="p-3.5">Specialty</th>
                      <th className="p-3.5">Commission Split</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">Digital Signature</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {applications
                      .filter((a) => a.status === "Approved")
                      .map((app) => (
                        <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                          <td className="p-3.5 font-bold text-slate-900">
                            <div>{app.fullName}</div>
                            <div className="text-[10px] text-slate-400 font-normal">{app.email}</div>
                          </td>
                          <td className="p-3.5 font-mono text-slate-700">{app.licenseNumber}</td>
                          <td className="p-3.5 text-slate-600">{app.specialty}</td>
                          <td className="p-3.5 font-black text-emerald-600 bg-emerald-50/50">
                            {app.commissionSplitPct || 70}% Agent / {100 - (app.commissionSplitPct || 70)}% Agency
                          </td>
                          <td className="p-3.5">
                            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-bold text-[10px] rounded-full">
                              Approved
                            </span>
                          </td>
                          <td className="p-3.5 italic text-slate-500">{app.digitalSignature}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: Sales & Commissions Tracker */}
      {activeTab === "sales" && (
        <div className="space-y-8">
          {/* Detailed Financial Summary Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-900 to-slate-900 text-white shadow-lg space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-300">
                Gross Closed Volume
              </span>
              <h3 className="text-3xl font-black text-white">
                {formatPrice(totalSalesRevenueUSD, currency)}
              </h3>
              <p className="text-xs text-emerald-100/80">
                Total property value brokered across {completedTx.length} verified transactions
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-900 to-slate-900 text-white shadow-lg space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-300">
                Total Gross Commission
              </span>
              <h3 className="text-3xl font-black text-white">
                {formatPrice(totalCommissionEarnedUSD, currency)}
              </h3>
              <p className="text-xs text-blue-100/80">
                Calculated at standard 5.0% average brokerage commission rate
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
                Agency Retained Net
              </span>
              <h3 className="text-3xl font-black text-slate-900">
                {formatPrice(totalAgencyNetUSD, currency)}
              </h3>
              <p className="text-xs text-slate-500">
                Net firm revenue after agent commission split allocations
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
                Agent Commission Payouts
              </span>
              <h3 className="text-3xl font-black text-indigo-600">
                {formatPrice(totalAgentPayoutsUSD, currency)}
              </h3>
              <p className="text-xs text-slate-500">
                Distributed to closing sales advisors & managing partners
              </p>
            </div>
          </div>

          {/* Visual Sales & Commission Performance Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Monthly Trend Area Chart */}
            <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Sales & Commission Growth Trend</h3>
                  <p className="text-xs text-slate-500">Monthly breakdown of sales volume and brokerage commission</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                  +164% Q3 Growth
                </span>
              </div>

              <div className="h-64 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorVol" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorComm" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
                      formatter={(val: any) => [formatPrice(Number(val), currency)]}
                    />
                    <Area type="monotone" dataKey="Volume" name="Sales Volume" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorVol)" isAnimationActive={false} />
                    <Area type="monotone" dataKey="Commission" name="Commission" stroke="#2563eb" strokeWidth={2.5} fillOpacity={1} fill="url(#colorComm)" isAnimationActive={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Agent Commission Leaderboard Box */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <span>Agent Leaderboard</span>
                </h3>
                <span className="text-xs text-slate-400 font-medium">Earned Split</span>
              </div>

              <div className="space-y-3 pt-2">
                {agentPerformance.map(({ agent, dealsCount, salesVolumeUSD, earnedCommUSD }) => (
                  <div key={agent.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img src={agent.photo} alt={agent.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{agent.name}</h4>
                        <span className="text-[10px] text-slate-500 block">
                          {dealsCount} Closed Deals • {formatPrice(salesVolumeUSD, currency)}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-black text-emerald-600 block">
                        {formatPrice(earnedCommUSD, currency)}
                      </span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase">Payout</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Transaction Ledger Table with Search & Record Action */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Recorded Sales & Commission Ledger</h3>
                <p className="text-xs text-slate-500">Official log of closed property transactions and commission breakdowns</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search by property, buyer, or agent..."
                    value={salesSearchQuery}
                    onChange={(e) => setSalesSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>

                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-700">
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-transparent text-xs font-bold text-slate-900 focus:outline-hidden cursor-pointer"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending Escrow">Pending Escrow</option>
                    <option value="Under Contract">Under Contract</option>
                  </select>
                </div>

                <button
                  onClick={exportSalesCSV}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                  <span>Export Sales CSV</span>
                </button>
              </div>
            </div>

            {/* Sales Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 font-bold uppercase tracking-wider">
                    <th className="p-3.5">Tx ID</th>
                    <th className="p-3.5">Property & Buyer</th>
                    <th className="p-3.5">Sale Price</th>
                    <th className="p-3.5">Gross Comm (5%)</th>
                    <th className="p-3.5">Agent Payout</th>
                    <th className="p-3.5">Agency Net</th>
                    <th className="p-3.5">Agent</th>
                    <th className="p-3.5">Closing Date</th>
                    <th className="p-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3.5 font-extrabold text-slate-900">{tx.id}</td>
                      <td className="p-3.5">
                        <span className="font-bold text-slate-900 block">{tx.propertyTitle}</span>
                        <span className="text-[10px] text-slate-500">Buyer: {tx.buyerName}</span>
                      </td>
                      <td className="p-3.5 font-black text-slate-900">
                        {formatPrice(tx.salePriceUSD, currency)}
                      </td>
                      <td className="p-3.5 font-bold text-blue-600">
                        {formatPrice(tx.totalCommissionUSD, currency)}
                        <span className="text-[9px] text-slate-400 block font-normal">
                          ({tx.commissionRatePct}%)
                        </span>
                      </td>
                      <td className="p-3.5 font-bold text-emerald-600">
                        {formatPrice(tx.agentCommissionUSD, currency)}
                        <span className="text-[9px] text-slate-400 block font-normal">
                          ({tx.agentSplitPct}% split)
                        </span>
                      </td>
                      <td className="p-3.5 font-bold text-slate-900">
                        {formatPrice(tx.agencyNetUSD, currency)}
                      </td>
                      <td className="p-3.5 font-medium">{tx.agentName}</td>
                      <td className="p-3.5 text-slate-500">{tx.closingDate}</td>
                      <td className="p-3.5">
                        <span
                          className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                            tx.status === "Completed"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : tx.status === "Pending Escrow"
                              ? "bg-amber-50 text-amber-700 border border-amber-200"
                              : "bg-blue-50 text-blue-700 border border-blue-200"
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
        </div>
      )}

      {/* TAB 2: Properties Index */}
      {activeTab === "overview" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
          {/* Table Search Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search listings by title or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:border-blue-600"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={exportPropertiesCSV}
                className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>Export Inventory CSV</span>
              </button>

              <span className="text-xs text-slate-500 font-medium">
                Showing {filteredProps.length} of {properties.length} listings
              </span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="p-3.5">Property</th>
                  <th className="p-3.5">Price</th>
                  <th className="p-3.5">City</th>
                  <th className="p-3.5">Type</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Featured</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredProps.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images[0]}
                          alt={p.title}
                          className="w-12 h-12 rounded-lg object-cover shrink-0"
                        />
                        <div>
                          <span
                            onClick={() => onSelectProperty(p)}
                            className="font-bold text-slate-900 hover:text-blue-600 cursor-pointer block line-clamp-1"
                          >
                            {p.title}
                          </span>
                          <span className="text-[10px] text-slate-400">{p.id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-3.5 font-bold text-slate-900">
                      {formatPrice(p.priceUSD, currency)}
                    </td>
                    <td className="p-3.5 font-medium">{p.city}</td>
                    <td className="p-3.5">{p.type}</td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-bold text-[10px]">
                        {p.status}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <button
                        onClick={() => handleToggleFeatured(p.id)}
                        className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                          p.isFeatured
                            ? "bg-amber-100 border-amber-300 text-amber-700 font-bold"
                            : "bg-slate-100 border-slate-200 text-slate-400"
                        }`}
                      >
                        <Star className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </td>
                    <td className="p-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenEditModal(p)}
                          className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors cursor-pointer"
                          title="Edit Property Listing"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProperty(p.id)}
                          className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer"
                          title="Delete Property"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Client Inquiries */}
      {activeTab === "inquiries" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900">Live Client Inquiries</h3>
          <div className="divide-y divide-slate-100 text-xs">
            <div className="py-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Chief Adewale Sterling</span>
                <span className="text-slate-400">2 hours ago</span>
              </div>
              <p className="text-blue-600 font-medium">Re: The Imperia Serviced Family Residence</p>
              <p className="text-slate-600">
                "We are looking to complete the final deed signing for this serviced residence in Ikoyi. Please confirm our closing schedule."
              </p>
            </div>
            <div className="py-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Dr. Farouk Al-Mansoor</span>
                <span className="text-slate-400">5 hours ago</span>
              </div>
              <p className="text-blue-600 font-medium">Re: Guzape Heights 4-Bedroom Terrace Duplex</p>
              <p className="text-slate-600">
                "Requesting bank escrow wire instructions for the Guzape terrace acquisition."
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Agents */}
      {activeTab === "agents" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_AGENTS.map((ag) => (
            <div key={ag.id} className="p-6 rounded-3xl bg-white border border-slate-200 flex gap-4 shadow-xs">
              <img
                src={ag.photo}
                alt={ag.name}
                className="w-16 h-16 rounded-2xl object-cover shrink-0"
              />
              <div className="space-y-1 text-xs flex-1">
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                  {ag.position}
                </span>
                <h4 className="text-base font-bold text-slate-900">{ag.name}</h4>
                <p className="text-slate-500">{ag.phone} • {ag.email}</p>
                <div className="flex items-center gap-3 text-[11px] font-bold text-slate-700 pt-2">
                  <span>Listings: {ag.activeListingsCount}</span>
                  <span>•</span>
                  <span>Transactions: {ag.totalTransactionsCount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* RECORD CLOSED SALE MODAL */}
      {showRecordSaleModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-black text-slate-900">Record Closed Sale & Commission</h3>
                <p className="text-xs text-slate-500">Log a completed transaction to calculate agent commission splits</p>
              </div>
              <Receipt className="w-6 h-6 text-emerald-600" />
            </div>

            <form onSubmit={handleRecordSale} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Select Property Listing *</label>
                <select
                  value={salePropTitle}
                  onChange={(e) => {
                    setSalePropTitle(e.target.value);
                    const matched = properties.find((p) => p.title === e.target.value);
                    if (matched) setSalePriceUSD(matched.priceUSD);
                  }}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600 cursor-pointer"
                >
                  {properties.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title} ({formatPrice(p.priceUSD, currency)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Buyer / Client Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alhaji Mustapha Danjuma"
                  value={saleBuyer}
                  onChange={(e) => setSaleBuyer(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Sale Price Base Amount *</label>
                  <input
                    type="number"
                    required
                    value={salePriceUSD}
                    onChange={(e) => setSalePriceUSD(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600 font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Gross Commission Rate (%)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={saleCommRate}
                    onChange={(e) => setSaleCommRate(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Closing Agent *</label>
                  <select
                    value={saleAgentName}
                    onChange={(e) => setSaleAgentName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600 cursor-pointer"
                  >
                    {MOCK_AGENTS.map((a) => (
                      <option key={a.id} value={a.name}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Agent Split Share (%)</label>
                  <input
                    type="number"
                    value={saleAgentSplit}
                    onChange={(e) => setSaleAgentSplit(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Closing Date</label>
                  <input
                    type="date"
                    value={saleClosingDate}
                    onChange={(e) => setSaleClosingDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Payment Status</label>
                  <select
                    value={saleStatus}
                    onChange={(e) => setSaleStatus(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600 cursor-pointer"
                  >
                    <option value="Completed">Completed</option>
                    <option value="Pending Escrow">Pending Escrow</option>
                    <option value="Under Contract">Under Contract</option>
                  </select>
                </div>
              </div>

              {/* Dynamic Calculation Live Preview */}
              <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs space-y-1 mt-2">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Gross Commission:</span>
                  <span className="text-blue-700">
                    {formatPrice((salePriceUSD * saleCommRate) / 100, currency)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Agent Payout ({saleAgentSplit}%):</span>
                  <span className="font-bold text-emerald-700">
                    {formatPrice((((salePriceUSD * saleCommRate) / 100) * saleAgentSplit) / 100, currency)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Agency Retained ({100 - saleAgentSplit}%):</span>
                  <span className="font-bold text-slate-900">
                    {formatPrice(((salePriceUSD * saleCommRate) / 100) * (1 - saleAgentSplit / 100), currency)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowRecordSaleModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-colors cursor-pointer shadow-md shadow-emerald-600/30"
                >
                  Save Deal to Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD NEW LISTING MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900">Add New Property Listing</h3>

            <form onSubmit={handleAddProperty} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Property Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Royal Emerald Penthouse"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Price Base Amount *</label>
                  <input
                    type="number"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">City *</label>
                  <select
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600 cursor-pointer"
                  >
                    <option value="Lagos">Lagos</option>
                    <option value="Abuja">Abuja</option>
                    <option value="Port Harcourt">Port Harcourt</option>
                    <option value="Benin City">Benin City</option>
                    <option value="Uyo">Uyo</option>
                    <option value="Calabar">Calabar</option>
                    <option value="London">London</option>
                    <option value="Dubai">Dubai</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600 cursor-pointer"
                  >
                    <option value="House">House</option>
                    <option value="Villa">Villa</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Land">Land</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Bedrooms</label>
                  <input
                    type="number"
                    value={newBeds}
                    onChange={(e) => setNewBeds(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Bathrooms</label>
                  <input
                    type="number"
                    value={newBaths}
                    onChange={(e) => setNewBaths(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Street Address</label>
                <input
                  type="text"
                  placeholder="e.g. 10 Diplomatic Drive"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                />
              </div>

              <div className="flex items-center gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Edit Property Listing */}
      {editingProperty && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold flex items-center gap-2">
                  <Edit className="w-5 h-5 text-blue-400" />
                  <span>Edit Property Listing</span>
                </h3>
                <p className="text-xs text-slate-400">Editing ID: {editingProperty.id}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingProperty(null)}
                className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditProperty} className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Property Title</label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600 font-medium"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Price (USD Base)</label>
                  <input
                    type="number"
                    required
                    value={editPrice}
                    onChange={(e) => setEditPrice(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600 font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Listing Status</label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  >
                    <option value="For Sale">For Sale</option>
                    <option value="For Rent">For Rent</option>
                    <option value="Short Let">Short Let</option>
                    <option value="Under Contract">Under Contract</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Property Type</label>
                  <select
                    value={editType}
                    onChange={(e) => setEditType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  >
                    <option value="House">House</option>
                    <option value="Villa">Villa</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Land">Land</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Category</label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  >
                    <option value="Houses">Houses</option>
                    <option value="Apartments">Apartments</option>
                    <option value="Villas">Villas</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Land">Land</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={editCity}
                    onChange={(e) => setEditCity(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Address</label>
                  <input
                    type="text"
                    required
                    value={editAddress}
                    onChange={(e) => setEditAddress(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Bedrooms</label>
                  <input
                    type="number"
                    value={editBeds}
                    onChange={(e) => setEditBeds(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Bathrooms</label>
                  <input
                    type="number"
                    value={editBaths}
                    onChange={(e) => setEditBaths(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Garages</label>
                  <input
                    type="number"
                    value={editGarages}
                    onChange={(e) => setEditGarages(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Building SqFt</label>
                  <input
                    type="number"
                    value={editBuildingSqft}
                    onChange={(e) => setEditBuildingSqft(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Property Description</label>
                <textarea
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Image URLs (One per line)</label>
                <textarea
                  rows={2}
                  value={editImages}
                  onChange={(e) => setEditImages(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600 text-[11px] font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Features (comma separated)</label>
                  <input
                    type="text"
                    value={editFeatures}
                    onChange={(e) => setEditFeatures(e.target.value)}
                    placeholder="24/7 Security, Swimming Pool, Solar Power"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Amenities (comma separated)</label>
                  <input
                    type="text"
                    value={editAmenities}
                    onChange={(e) => setEditAmenities(e.target.value)}
                    placeholder="Smart Home Automation, Ocean View, Helipad"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="editIsFeatured"
                  checked={editIsFeatured}
                  onChange={(e) => setEditIsFeatured(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded-xs border-slate-300 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="editIsFeatured" className="font-bold text-slate-800 cursor-pointer">
                  Highlight as Featured Property Listing on Homepage
                </label>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingProperty(null)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Save Property Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Review Agent Application & Onboard */}
      {selectedAppForModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={
                    selectedAppForModal.photoUrl ||
                    "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300"
                  }
                  alt={selectedAppForModal.fullName}
                  className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shrink-0"
                />
                <div>
                  <h3 className="text-lg font-black text-slate-900">{selectedAppForModal.fullName}</h3>
                  <p className="text-xs text-slate-500">{selectedAppForModal.email} • {selectedAppForModal.phone}</p>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md inline-block mt-0.5">
                    {selectedAppForModal.agencyOrBrokerage || "Independent"} • {selectedAppForModal.experienceYears} Years Real Estate Experience
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedAppForModal(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Application Credentials Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                <span className="text-[10px] font-black uppercase text-slate-400 block">Licensing & Credentials</span>
                <div className="flex justify-between">
                  <span className="text-slate-500">License Number:</span>
                  <span className="font-bold text-slate-900 font-mono">{selectedAppForModal.licenseNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Specialty:</span>
                  <span className="font-medium text-slate-900">{selectedAppForModal.specialty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Submitted:</span>
                  <span className="text-slate-700">{selectedAppForModal.submittedAt}</span>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                <span className="text-[10px] font-black uppercase text-slate-400 block">Coverage Territories</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedAppForModal.preferredCities.map((city) => (
                    <span key={city} className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg font-semibold text-slate-800 text-[11px]">
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Candidate Bio */}
            {selectedAppForModal.bio && (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 text-xs">
                <span className="text-[10px] font-black uppercase text-slate-400 block">Candidate Statement / Bio</span>
                <p className="text-slate-700 leading-relaxed italic">"{selectedAppForModal.bio}"</p>
              </div>
            )}

            {/* Signed SOP Compliance Verification Box */}
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs space-y-2">
              <div className="flex items-center gap-2 text-emerald-900 font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Verified Signed SOP Agreement & Code of Ethics</span>
              </div>
              <p className="text-emerald-800 text-[11px] leading-relaxed">
                Applicant accepted all 10 clauses of the CITYSCAPE Real Estate Agent SOP including anti-gazumping, escrow strictness, and 24-hr lead response time.
              </p>
              <div className="pt-2 border-t border-emerald-200/60 flex items-center justify-between text-[11px]">
                <span className="text-emerald-700 font-medium">Digital Signature:</span>
                <span className="font-mono font-bold text-slate-900 bg-white px-2.5 py-0.5 rounded-md border border-emerald-300">
                  {selectedAppForModal.digitalSignature}
                </span>
              </div>
            </div>

            {/* Assign Commission Split Percentage */}
            <div className="p-5 bg-blue-50/70 rounded-2xl border border-blue-200 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    Assign Agent Commission Split Share
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Set default split percentage for deals closed by this agent.
                  </p>
                </div>
                <span className="text-lg font-black text-blue-700 bg-white px-3 py-1 rounded-xl border border-blue-200 shadow-xs">
                  {customSplitPct}% Agent / {100 - customSplitPct}% Firm
                </span>
              </div>

              <input
                type="range"
                min="50"
                max="90"
                step="5"
                value={customSplitPct}
                onChange={(e) => setCustomSplitPct(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase">
                <span>50% Standard</span>
                <span>70% Senior Agent</span>
                <span>80% Top Producer</span>
                <span>90% Executive Partner</span>
              </div>
            </div>

            {/* Rejection Reason Form */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">Rejection / Revision Note (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Please update license number with official state board verification link."
                value={rejectionReasonInput}
                onChange={(e) => setRejectionReasonInput(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-hidden focus:border-rose-600"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleRejectApp(selectedAppForModal.id, rejectionReasonInput || "Application criteria not met at this time.")}
                className="w-full sm:w-1/3 py-3 rounded-xl border border-rose-300 text-rose-700 hover:bg-rose-50 font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <X className="w-4 h-4" />
                <span>Reject Application</span>
              </button>

              <button
                type="button"
                onClick={() => handleApproveApp(selectedAppForModal.id, customSplitPct)}
                className="w-full sm:w-2/3 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition-colors cursor-pointer shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve & Onboard Agent ({customSplitPct}% Split)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
