import React, { useState } from "react";
import {
  Search,
  Grid,
  List,
  MapPin,
  SlidersHorizontal,
  X,
  Map as MapIcon,
  Filter,
  RotateCcw,
} from "lucide-react";
import { Property, Currency, FilterState } from "../types";
import { MOCK_PROPERTIES, PROPERTY_LOCATIONS, PROPERTY_TYPES } from "../data/mockData";
import { PropertyCard } from "../components/PropertyCard";
import { formatPrice } from "../utils/formatters";

interface PropertiesPageProps {
  properties?: Property[];
  currency: Currency;
  savedPropertyIds: string[];
  onToggleSave: (id: string) => void;
  compareList: Property[];
  onToggleCompare: (p: Property) => void;
  onSelectProperty: (p: Property) => void;
  onOpenSchedule: (p: Property) => void;
  appliedFilters: FilterState;
  onUpdateFilters: (filters: Partial<FilterState>) => void;
}

export const PropertiesPage: React.FC<PropertiesPageProps> = ({
  properties,
  currency,
  savedPropertyIds,
  onToggleSave,
  compareList,
  onToggleCompare,
  onSelectProperty,
  onOpenSchedule,
  appliedFilters,
  onUpdateFilters,
}) => {
  const [viewMode, setViewMode] = useState<"grid" | "list" | "map">("grid");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const propsList = properties || MOCK_PROPERTIES;

  // Filter Logic
  const filteredProperties = propsList.filter((p) => {
    if (
      appliedFilters.searchKeyword &&
      !p.title.toLowerCase().includes(appliedFilters.searchKeyword.toLowerCase()) &&
      !p.city.toLowerCase().includes(appliedFilters.searchKeyword.toLowerCase()) &&
      !p.address.toLowerCase().includes(appliedFilters.searchKeyword.toLowerCase())
    ) {
      return false;
    }

    if (appliedFilters.status !== "All" && p.status !== appliedFilters.status) {
      return false;
    }

    if (appliedFilters.type !== "All" && p.type !== appliedFilters.type) {
      return false;
    }

    if (appliedFilters.city !== "All" && p.city !== appliedFilters.city) {
      return false;
    }

    if (appliedFilters.category !== "All" && p.category !== appliedFilters.category) {
      return false;
    }

    if (p.priceUSD < appliedFilters.priceMin || p.priceUSD > appliedFilters.priceMax) {
      return false;
    }

    if (appliedFilters.bedrooms !== "Any") {
      const minBeds = parseInt(appliedFilters.bedrooms);
      if (p.bedrooms < minBeds) return false;
    }

    return true;
  }).sort((a, b) => {
    if (appliedFilters.sortBy === "price-asc") return a.priceUSD - b.priceUSD;
    if (appliedFilters.sortBy === "price-desc") return b.priceUSD - a.priceUSD;
    if (appliedFilters.sortBy === "rating") return b.rating - a.rating;
    return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime();
  });

  const handleResetFilters = () => {
    onUpdateFilters({
      status: "All",
      type: "All",
      city: "All",
      category: "All",
      priceMin: 0,
      priceMax: 328947.3684,
      bedrooms: "Any",
      bathrooms: "Any",
      searchKeyword: "",
      sortBy: "newest",
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      {/* Title & Search Header Bar */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
              Exclusive Inventory
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
              Properties Marketplace
            </h1>
          </div>

          {/* View Toggles & Mobile Filter Trigger */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center gap-2 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>

            <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 text-slate-600">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "grid" ? "bg-white text-blue-600 shadow-xs" : "hover:text-slate-900"
                }`}
                title="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "list" ? "bg-white text-blue-600 shadow-xs" : "hover:text-slate-900"
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("map")}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "map" ? "bg-white text-blue-600 shadow-xs" : "hover:text-slate-900"
                }`}
                title="Interactive Map View"
              >
                <MapIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Search & Sorting Bar */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by keyword, city, or address..."
              value={appliedFilters.searchKeyword}
              onChange={(e) => onUpdateFilters({ searchKeyword: e.target.value })}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:border-blue-600"
            />
          </div>

          <div className="flex items-center justify-between w-full sm:w-auto gap-4 text-xs font-semibold">
            <span className="text-slate-500">
              Showing <strong className="text-slate-900">{filteredProperties.length}</strong> Results
            </span>

            <div className="flex items-center gap-2">
              <span className="text-slate-400 text-[10px] uppercase font-bold">Sort By:</span>
              <select
                value={appliedFilters.sortBy}
                onChange={(e) => onUpdateFilters({ sortBy: e.target.value as any })}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 cursor-pointer focus:outline-hidden"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Filters Sidebar + Right Properties Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Sidebar Filters */}
        <div className="hidden lg:block space-y-6 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs h-fit sticky top-28">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Filter className="w-4 h-4 text-blue-600" />
              <span>Filter Properties</span>
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-xs text-blue-600 font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Status Filter */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
              Status
            </label>
            <select
              value={appliedFilters.status}
              onChange={(e) => onUpdateFilters({ status: e.target.value as any })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="For Sale">For Sale</option>
              <option value="For Rent">For Rent</option>
              <option value="Short Let">Short Let</option>
              <option value="Sold">Sold</option>
            </select>
          </div>

          {/* Property Type */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
              Type
            </label>
            <select
              value={appliedFilters.type}
              onChange={(e) => onUpdateFilters({ type: e.target.value as any })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 cursor-pointer"
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t === "All Types" ? "All" : t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* City */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
              City / Location
            </label>
            <select
              value={appliedFilters.city}
              onChange={(e) => onUpdateFilters({ city: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 cursor-pointer"
            >
              {PROPERTY_LOCATIONS.map((loc) => (
                <option key={loc} value={loc === "All Locations" ? "All" : loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Bedrooms */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
              Bedrooms
            </label>
            <select
              value={appliedFilters.bedrooms}
              onChange={(e) => onUpdateFilters({ bedrooms: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 cursor-pointer"
            >
              <option value="Any">Any Bedrooms</option>
              <option value="1+">1+ Bedroom</option>
              <option value="2+">2+ Bedrooms</option>
              <option value="3+">3+ Bedrooms</option>
              <option value="4+">4+ Bedrooms</option>
              <option value="5+">5+ Bedrooms</option>
            </select>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Max Budget:</span>
              <span className="text-blue-600 font-black">
                {formatPrice(appliedFilters.priceMax, currency)}
              </span>
            </div>
            <input
              type="range"
              min={65.7895}
              max={328947.3684}
              step={657.8947}
              value={appliedFilters.priceMax}
              onChange={(e) => onUpdateFilters({ priceMax: Number(e.target.value) })}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-3 space-y-6">
          {viewMode === "map" ? (
            /* Interactive Map View */
            <div className="bg-slate-900 text-white rounded-3xl h-[600px] p-8 relative overflow-hidden flex flex-col justify-between border border-slate-800">
              <div className="relative z-10 space-y-2 max-w-md">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800">
                  Interactive Spatial Map
                </span>
                <h3 className="text-xl font-bold">Geographic Portfolio View</h3>
                <p className="text-xs text-slate-300">
                  Showing spatial pin points across West Africa and global financial centers. Click pins to inspect property cards.
                </p>
              </div>

              {/* Map Canvas Visual Mock with Pin Markers */}
              <div className="absolute inset-0 bg-slate-950/90 flex items-center justify-center">
                <div className="relative w-full h-full bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

                {/* Simulated Pins */}
                {filteredProperties.map((p, idx) => (
                  <div
                    key={p.id}
                    onClick={() => onSelectProperty(p)}
                    className="absolute z-20 group cursor-pointer transition-transform hover:scale-110"
                    style={{
                      top: `${30 + (idx * 14) % 55}%`,
                      left: `${20 + (idx * 22) % 65}%`,
                    }}
                  >
                    <div className="px-2.5 py-1 rounded-full bg-blue-600 text-white text-[10px] font-black shadow-lg border border-white flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-amber-300" />
                      <span>{formatPrice(p.priceUSD, currency)}</span>
                    </div>

                    <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white text-slate-900 p-2 rounded-xl shadow-2xl text-[11px]">
                      <img src={p.images[0]} alt={p.title} className="w-full h-20 object-cover rounded-lg mb-1" />
                      <p className="font-bold truncate">{p.title}</p>
                      <span className="text-blue-600 font-extrabold">{formatPrice(p.priceUSD, currency)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : filteredProperties.length === 0 ? (
            /* Empty State */
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4">
              <Search className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900">No Properties Found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                No luxury listings match your active filters. Try adjusting your search query, budget range, or location.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            /* Property Grid / List View */
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "space-y-6"
              }
            >
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  currency={currency}
                  isSaved={savedPropertyIds.includes(property.id)}
                  onToggleSave={onToggleSave}
                  isCompared={compareList.some((cp) => cp.id === property.id)}
                  onToggleCompare={onToggleCompare}
                  onSelectProperty={onSelectProperty}
                  onOpenSchedule={onOpenSchedule}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
