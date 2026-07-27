import React, { useState } from "react";
import { Hero } from "../components/Hero";
import { PropertyCard } from "../components/PropertyCard";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { PropertyCategories } from "../components/PropertyCategories";
import { StatisticsSection } from "../components/StatisticsSection";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { MortgageCalculator } from "../components/MortgageCalculator";
import { Property, Currency, FilterState, PropertyCategory } from "../types";
import { MOCK_PROPERTIES } from "../data/mockData";
import { ArrowRight, Sparkles, Building2, PhoneCall } from "lucide-react";

interface HomePageProps {
  properties?: Property[];
  currency: Currency;
  savedPropertyIds: string[];
  onToggleSave: (id: string) => void;
  compareList: Property[];
  onToggleCompare: (p: Property) => void;
  onSelectProperty: (p: Property) => void;
  onOpenSchedule: (p: Property) => void;
  onOpenAIConcierge: () => void;
  setActiveTab: (tab: string) => void;
  onApplyFilters: (filters: Partial<FilterState>) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  properties,
  currency,
  savedPropertyIds,
  onToggleSave,
  compareList,
  onToggleCompare,
  onSelectProperty,
  onOpenSchedule,
  onOpenAIConcierge,
  setActiveTab,
  onApplyFilters,
}) => {
  const [featuredTab, setFeaturedTab] = useState<"All" | "Sale" | "Rent" | "ShortLet">("All");

  const propsList = properties || MOCK_PROPERTIES;

  const featuredProperties = propsList.filter((p) => {
    if (featuredTab === "Sale") return p.status === "For Sale";
    if (featuredTab === "Rent") return p.status === "For Rent";
    if (featuredTab === "ShortLet") return p.status === "Short Let";
    return true;
  });

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <Hero
        currency={currency}
        onSearch={(filters) => {
          onApplyFilters(filters);
          setActiveTab("properties");
        }}
        onOpenAIConcierge={onOpenAIConcierge}
      />

      {/* Featured Properties Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
                Handpicked Inventory
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
                Featured Luxury Properties
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl">
              {(["All", "Sale", "Rent", "ShortLet"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFeaturedTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                    featuredTab === tab
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab === "All"
                    ? "All Properties"
                    : tab === "Sale"
                    ? "For Sale"
                    : tab === "Rent"
                    ? "For Rent"
                    : "Short Lets"}
                </button>
              ))}
            </div>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.slice(0, 6).map((property) => (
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

          {/* View All Button */}
          <div className="text-center pt-6">
            <button
              onClick={() => setActiveTab("properties")}
              className="px-8 py-4 rounded-2xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-extrabold uppercase tracking-wider transition-colors inline-flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Explore All {MOCK_PROPERTIES.length} Listings</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Property Categories */}
      <PropertyCategories
        onSelectCategory={(cat: PropertyCategory) => {
          onApplyFilters({ category: cat });
          setActiveTab("properties");
        }}
      />

      {/* Statistics Counter */}
      <StatisticsSection />

      {/* Standalone Mortgage Calculator */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <MortgageCalculator currency={currency} />
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Big CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-slate-950 via-slate-900 to-blue-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-bold text-amber-300 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-800/50 uppercase tracking-widest">
              Exclusive VIP Consultation
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Ready to Find Your Next Luxury Property?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Connect directly with CEO Akracy Akra or our senior advisory board for confidential portfolio acquisitions and off-market listings.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <button
              onClick={() => setActiveTab("contact")}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Contact CEO Office</span>
            </button>

            <button
              onClick={onOpenAIConcierge}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Ask AI Advisor</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
