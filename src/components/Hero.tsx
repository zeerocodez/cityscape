import React, { useState } from "react";
import {
  Search,
  MapPin,
  DollarSign,
  Building2,
  Bed,
  Bath,
  SlidersHorizontal,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
} from "lucide-react";
import { FilterState, Currency } from "../types";
import { PROPERTY_LOCATIONS, PROPERTY_TYPES, CURRENCIES } from "../data/mockData";
import { formatPrice } from "../utils/formatters";

interface HeroProps {
  currency?: Currency;
  onSearch: (filters: Partial<FilterState>) => void;
  onOpenAIConcierge: () => void;
}

export const Hero: React.FC<HeroProps> = ({ currency = "NGN", onSearch, onOpenAIConcierge }) => {
  const [activeTab, setActiveTab] = useState<"For Sale" | "For Rent" | "Land" | "Commercial">("For Sale");
  const [location, setLocation] = useState("All Locations");
  const [propertyType, setPropertyType] = useState("All Types");
  const [bedrooms, setBedrooms] = useState("Any");
  const [priceMax, setPriceMax] = useState(328947.3684);

  const handleApplySearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      status: activeTab === "Land" ? "For Sale" : activeTab === "Commercial" ? "For Sale" : activeTab,
      type: activeTab === "Land" ? "Land" : activeTab === "Commercial" ? "Commercial" : propertyType === "All Types" ? "All" : propertyType,
      city: location === "All Locations" ? "All" : location,
      bedrooms: bedrooms,
      priceMax: priceMax,
    });
  };

  return (
    <div className="relative min-h-[85vh] flex flex-col justify-between bg-slate-950 text-white overflow-hidden">
      {/* Background Hero Image with Dark Gradient Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000"
          alt="Cityscape Luxury Real Estate"
          className="w-full h-full object-cover scale-105 animate-pulse-subtle"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-900/60" />
      </div>

      {/* Decorative Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[140px] pointer-events-none rounded-full" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-12 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-amber-300 text-xs font-semibold shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>CITYSCAPE LUXURY PROPERTIES • WEST AFRICA & GLOBAL HUBS</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1]">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-amber-300">Dream Property</span> Today
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
            Discover luxury homes, apartments, lands, and commercial properties across your preferred locations with West Africa’s premier real estate firm.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={handleApplySearch}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-bold shadow-xl shadow-blue-600/30 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Browse Properties</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenAIConcierge}
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-sm font-bold transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Ask AI Concierge</span>
            </button>
          </div>
        </div>

        {/* Floating Search Bar Console */}
        <div className="mt-12 bg-white/95 backdrop-blur-xl rounded-3xl p-4 sm:p-6 shadow-2xl border border-slate-200 text-slate-900">
          {/* Status Tabs */}
          <div className="flex items-center gap-2 pb-4 border-b border-slate-100 overflow-x-auto">
            {(["For Sale", "For Rent", "Land", "Commercial"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {tab === "For Sale" ? "Buy" : tab === "For Rent" ? "Rent" : tab}
              </button>
            ))}
          </div>

          {/* Filter Inputs Grid */}
          <form onSubmit={handleApplySearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-4 items-end">
            {/* Location */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                Location
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-blue-600 absolute left-3 top-3" />
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-xs font-semibold text-slate-900 focus:outline-hidden focus:border-blue-600 cursor-pointer"
                >
                  {PROPERTY_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Property Type */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                Property Type
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-blue-600 absolute left-3 top-3" />
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-xs font-semibold text-slate-900 focus:outline-hidden focus:border-blue-600 cursor-pointer"
                >
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Bedrooms */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                Bedrooms
              </label>
              <div className="relative">
                <Bed className="w-4 h-4 text-blue-600 absolute left-3 top-3" />
                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-xs font-semibold text-slate-900 focus:outline-hidden focus:border-blue-600 cursor-pointer"
                >
                  <option value="Any">Any Bedrooms</option>
                  <option value="1+">1+ Bed</option>
                  <option value="2+">2+ Beds</option>
                  <option value="3+">3+ Beds</option>
                  <option value="4+">4+ Beds</option>
                  <option value="5+">5+ Beds</option>
                </select>
              </div>
            </div>

            {/* Max Budget */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                Max Budget
              </label>
              <div className="relative">
                <span className="w-4 h-4 text-blue-600 font-extrabold text-xs absolute left-3 top-2.5 flex items-center justify-center pointer-events-none">
                  {CURRENCIES[currency]?.symbol || "₦"}
                </span>
                <select
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-xs font-semibold text-slate-900 focus:outline-hidden focus:border-blue-600 cursor-pointer"
                >
                  <option value={328947.3684}>Up to {formatPrice(328947.3684, currency as Currency)}+</option>
                  <option value={65789.4737}>Up to {formatPrice(65789.4737, currency as Currency)}</option>
                  <option value={32894.7368}>Up to {formatPrice(32894.7368, currency as Currency)}</option>
                  <option value={6578.9474}>Up to {formatPrice(6578.9474, currency as Currency)}</option>
                  <option value={3289.4737}>Up to {formatPrice(3289.4737, currency as Currency)}</option>
                  <option value={657.8947}>Up to {formatPrice(657.8947, currency as Currency)}</option>
                  <option value={328.9474}>Up to {formatPrice(328.9474, currency as Currency)}</option>
                  <option value={65.7895}>Up to {formatPrice(65.7895, currency as Currency)}</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Search className="w-4 h-4" />
                <span>Search Properties</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
