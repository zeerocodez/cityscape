import React, { useState } from "react";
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
} from "lucide-react";
import { Property, Currency } from "../types";
import { MOCK_PROPERTIES, MOCK_AGENTS } from "../data/mockData";
import { formatPrice } from "../utils/formatters";

interface AdminDashboardProps {
  currency: Currency;
  onSelectProperty: (p: Property) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currency,
  onSelectProperty,
}) => {
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);
  const [activeTab, setActiveTab] = useState<"overview" | "properties" | "inquiries" | "agents">("overview");

  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  // Form State for New Property
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState(1500000);
  const [newType, setNewType] = useState("Villa");
  const [newStatus, setNewStatus] = useState("For Sale");
  const [newCity, setNewCity] = useState("Lagos");
  const [newAddress, setNewAddress] = useState("");
  const [newBeds, setNewBeds] = useState(5);
  const [newBaths, setNewBaths] = useState(6);
  const [newSqft, setNewSqft] = useState(6500);

  const handleDeleteProperty = (id: string) => {
    if (confirm("Are you sure you want to delete this property listing?")) {
      setProperties((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleToggleFeatured = (id: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isFeatured: !p.isFeatured } : p))
    );
  };

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    const newProp: Property = {
      id: `prop-${Date.now()}`,
      title: newTitle || "Cityscape New Luxury Estate",
      description: "A masterfully designed luxury residence featuring premium architectural finishes, private swimming pool, smart security, and high-yielding investment potential.",
      priceUSD: Number(newPrice),
      status: newStatus as any,
      type: newType as any,
      category: "Luxury Homes",
      bedrooms: Number(newBeds),
      bathrooms: Number(newBaths),
      garages: 3,
      landSizeSqft: Number(newSqft) * 2,
      buildingSizeSqft: Number(newSqft),
      yearBuilt: 2026,
      address: newAddress || "Prime Residential Way",
      city: newCity,
      stateRegion: `${newCity} Region`,
      country: "Nigeria",
      lat: 6.45,
      lng: 3.43,
      features: ["Private Swimming Pool", "24/7 Smart Security", "Solar Backup"],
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
    setShowAddModal(false);
    setNewTitle("");
    setNewAddress("");
  };

  const exportCSV = () => {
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
    link.setAttribute("download", `Cityscape_Properties_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredProps = properties.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      {/* Admin Title Bar */}
      <div className="p-8 rounded-3xl bg-slate-950 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl border border-slate-800">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 bg-amber-950/80 px-2.5 py-1 rounded border border-amber-800/50">
            Executive Control Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white mt-2">
            CITYSCAPE Admin Panel
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real estate inventory management, lead pipeline & analytics
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportCSV}
            className="px-4 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-200 text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Export CSV Report</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-blue-600/30"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Listing</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Listed Portfolio</span>
            <Building2 className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-2xl font-black text-slate-900">{properties.length}</span>
          <span className="text-[10px] text-emerald-600 font-bold block mt-1">
            +3 new this month
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Total Valuation</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="text-2xl font-black text-slate-900">$48.2M</span>
          <span className="text-[10px] text-slate-400 block mt-1">Combined Asset Value</span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Monthly Inquiries</span>
            <MessageSquare className="w-4 h-4 text-indigo-600" />
          </div>
          <span className="text-2xl font-black text-slate-900">142</span>
          <span className="text-[10px] text-emerald-600 font-bold block mt-1">
            98.4% Response Rate
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Active Agents</span>
            <Users className="w-4 h-4 text-amber-600" />
          </div>
          <span className="text-2xl font-black text-slate-900">{MOCK_AGENTS.length}</span>
          <span className="text-[10px] text-slate-400 block mt-1">Across 6 Key Cities</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            activeTab === "overview"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Properties Index ({properties.length})
        </button>
        <button
          onClick={() => setActiveTab("inquiries")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            activeTab === "inquiries"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Recent Inquiries (142)
        </button>
        <button
          onClick={() => setActiveTab("agents")}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            activeTab === "agents"
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Managing Agents ({MOCK_AGENTS.length})
        </button>
      </div>

      {/* Property Table Tab */}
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

            <span className="text-xs text-slate-500 font-medium">
              Showing {filteredProps.length} of {properties.length} listings
            </span>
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
                      <button
                        onClick={() => handleDeleteProperty(p.id)}
                        className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer"
                        title="Delete Property"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Inquiries Feed Tab */}
      {activeTab === "inquiries" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900">Live Client Inquiries</h3>
          <div className="divide-y divide-slate-100 text-xs">
            <div className="py-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Chief Gabriel Oladipo</span>
                <span className="text-slate-400">2 hours ago</span>
              </div>
              <p className="text-blue-600 font-medium">Re: The Imperia Waterfront Mansion ($3,850,000)</p>
              <p className="text-slate-600">
                "We are looking to inspect this waterfront villa on Banana Island this Friday with my lawyers. Please confirm availability."
              </p>
            </div>
            <div className="py-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">Dr. Elizabeth Campbell</span>
                <span className="text-slate-400">5 hours ago</span>
              </div>
              <p className="text-blue-600 font-medium">Re: Cityscape Sky Tower Penthouse ($2,400,000)</p>
              <p className="text-slate-600">
                "Requesting virtual 3D tour link and floorplan PDF for the triplex penthouse in Maitama Abuja."
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Agents Tab */}
      {activeTab === "agents" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_AGENTS.map((ag) => (
            <div key={ag.id} className="p-6 rounded-3xl bg-white border border-slate-200 flex gap-4">
              <img
                src={ag.photo}
                alt={ag.name}
                className="w-16 h-16 rounded-2xl object-cover shrink-0"
              />
              <div className="space-y-1 text-xs">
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

      {/* Add New Listing Modal */}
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
                  <label className="font-semibold text-slate-700 block mb-1">Price Base Amount (Auto-converts to ₦ NGN) *</label>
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
    </div>
  );
};
