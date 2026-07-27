import React from "react";
import {
  Home,
  Building,
  Castle,
  Trees,
  Briefcase,
  Building2,
  Warehouse,
  Crown,
  Calendar,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { PropertyCategory } from "../types";

interface PropertyCategoriesProps {
  onSelectCategory: (category: PropertyCategory) => void;
}

export const PropertyCategories: React.FC<PropertyCategoriesProps> = ({
  onSelectCategory,
}) => {
  const categories = [
    {
      name: "Waterfront Mansions" as PropertyCategory,
      count: "18 Listings",
      icon: Crown,
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Villas" as PropertyCategory,
      count: "24 Listings",
      icon: Castle,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Apartments" as PropertyCategory,
      count: "36 Listings",
      icon: Building,
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Luxury Homes" as PropertyCategory,
      count: "42 Listings",
      icon: Home,
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Lands" as PropertyCategory,
      count: "15 Parcels",
      icon: Trees,
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Commercial" as PropertyCategory,
      count: "12 Towers",
      icon: Building2,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Short Lets" as PropertyCategory,
      count: "28 Suites",
      icon: Calendar,
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Investment Properties" as PropertyCategory,
      count: "10 High Yield",
      icon: TrendingUp,
      image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=600",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
              Curated Portfolios
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
              Explore Property Categories
            </h2>
          </div>
          <p className="text-xs text-slate-500 max-w-md">
            From waterfront sanctuaries and high-rise penthouses to commercial towers and prime development lands.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                onClick={() => onSelectCategory(cat.name)}
                className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center text-amber-300 mb-2">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-base text-white group-hover:text-amber-300 transition-colors">
                    {cat.name}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>{cat.count}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
