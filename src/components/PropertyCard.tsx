import React from "react";
import {
  Bed,
  Bath,
  Square,
  Car,
  MapPin,
  Heart,
  Scale,
  Eye,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Property, Currency } from "../types";
import { formatPrice } from "../utils/formatters";

interface PropertyCardProps {
  property: Property;
  currency: Currency;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  isCompared: boolean;
  onToggleCompare: (property: Property) => void;
  onSelectProperty: (property: Property) => void;
  onOpenSchedule?: (property: Property) => void;
  viewMode?: "grid" | "list";
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  currency,
  isSaved,
  onToggleSave,
  isCompared,
  onToggleCompare,
  onSelectProperty,
  onOpenSchedule,
  viewMode = "grid",
}) => {
  if (viewMode === "list") {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-lg transition-all overflow-hidden flex flex-col md:flex-row group">
        {/* Image Container */}
        <div className="relative md:w-2/5 h-64 md:h-auto overflow-hidden shrink-0">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />

          {/* Status Badge */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-sm ${
                property.status === "For Sale"
                  ? "bg-blue-600"
                  : property.status === "For Rent"
                  ? "bg-emerald-600"
                  : property.status === "Short Let"
                  ? "bg-indigo-600"
                  : "bg-amber-600"
              }`}
            >
              {property.status}
            </span>
            {property.isFeatured && (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-900/90 text-amber-300 backdrop-blur-md flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>Featured</span>
              </span>
            )}
          </div>

          {/* Quick Actions overlay */}
          <div className="absolute top-3 right-3 flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(property.id);
              }}
              className={`p-2.5 rounded-full backdrop-blur-md transition-all shadow-sm cursor-pointer ${
                isSaved
                  ? "bg-rose-500 text-white"
                  : "bg-slate-900/60 text-white hover:bg-slate-900"
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? "fill-white" : ""}`} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompare(property);
              }}
              className={`p-2.5 rounded-full backdrop-blur-md transition-all shadow-sm cursor-pointer ${
                isCompared
                  ? "bg-blue-600 text-white"
                  : "bg-slate-900/60 text-white hover:bg-slate-900"
              }`}
            >
              <Scale className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                  {property.type} • {property.category}
                </span>
                <h3
                  onClick={() => onSelectProperty(property)}
                  className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors cursor-pointer mt-0.5 line-clamp-1"
                >
                  {property.title}
                </h3>
              </div>
              <div className="text-right shrink-0">
                <span className="text-2xl font-black text-slate-900 block">
                  {formatPrice(property.priceUSD, currency)}
                </span>
                {property.status === "Short Let" && (
                  <span className="text-xs text-slate-500 font-medium">/ night</span>
                )}
              </div>
            </div>

            <p className="text-xs text-slate-500 flex items-center gap-1 mb-3">
              <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>{property.address}, {property.city}</span>
            </p>

            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
              {property.description}
            </p>

            {/* Spec Bar */}
            <div className="grid grid-cols-4 gap-2 py-3 px-4 rounded-xl bg-slate-50 text-slate-700 text-xs font-semibold mb-4 border border-slate-100">
              {property.bedrooms > 0 && (
                <div className="flex items-center gap-1.5">
                  <Bed className="w-4 h-4 text-slate-500" />
                  <span>{property.bedrooms} Beds</span>
                </div>
              )}
              {property.bathrooms > 0 && (
                <div className="flex items-center gap-1.5">
                  <Bath className="w-4 h-4 text-slate-500" />
                  <span>{property.bathrooms} Baths</span>
                </div>
              )}
              {property.garages > 0 && (
                <div className="flex items-center gap-1.5">
                  <Car className="w-4 h-4 text-slate-500" />
                  <span>{property.garages} Cars</span>
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <Square className="w-4 h-4 text-slate-500" />
                <span>{property.buildingSizeSqft.toLocaleString()} sqft</span>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              <span>{property.viewsCount} views</span>
            </span>

            <div className="flex items-center gap-2">
              {onOpenSchedule && (
                <button
                  onClick={() => onOpenSchedule(property)}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  Schedule Tour
                </button>
              )}
              <button
                onClick={() => onSelectProperty(property)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-blue-600 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group hover:-translate-y-1">
      {/* Property Image Header */}
      <div className="relative h-64 overflow-hidden bg-slate-100">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20" />

        {/* Status Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-white shadow-md ${
              property.status === "For Sale"
                ? "bg-blue-600"
                : property.status === "For Rent"
                ? "bg-emerald-600"
                : property.status === "Short Let"
                ? "bg-indigo-600"
                : "bg-amber-600"
            }`}
          >
            {property.status}
          </span>
          {property.isFeatured && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-900/90 text-amber-300 backdrop-blur-md flex items-center gap-1 shadow-md">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Featured</span>
            </span>
          )}
        </div>

        {/* Quick Action Overlay Buttons */}
        <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(property.id);
            }}
            className={`p-2.5 rounded-full backdrop-blur-md transition-all shadow-md cursor-pointer ${
              isSaved
                ? "bg-rose-500 text-white"
                : "bg-slate-900/60 text-white hover:bg-slate-900"
            }`}
            title="Save to Favorites"
          >
            <Heart className={`w-4 h-4 ${isSaved ? "fill-white" : ""}`} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(property);
            }}
            className={`p-2.5 rounded-full backdrop-blur-md transition-all shadow-md cursor-pointer ${
              isCompared
                ? "bg-blue-600 text-white"
                : "bg-slate-900/60 text-white hover:bg-slate-900"
            }`}
            title="Compare Property"
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Image Info Banner */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white z-10">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest bg-blue-600/90 px-2 py-0.5 rounded text-white backdrop-blur-xs">
              {property.type}
            </span>
            <div className="text-xl font-extrabold tracking-tight mt-1">
              {formatPrice(property.priceUSD, currency)}
              {property.status === "Short Let" && (
                <span className="text-xs font-medium text-slate-300"> / night</span>
              )}
            </div>
          </div>

          <div className="text-xs text-slate-200 bg-slate-900/60 backdrop-blur-md px-2.5 py-1 rounded-lg flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-blue-400" />
            <span>{property.city}</span>
          </div>
        </div>
      </div>

      {/* Body Information */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3
            onClick={() => onSelectProperty(property)}
            className="text-base font-bold text-slate-900 hover:text-blue-600 transition-colors cursor-pointer line-clamp-1 mb-1"
          >
            {property.title}
          </h3>

          <p className="text-xs text-slate-500 line-clamp-1 mb-3">
            {property.address}
          </p>

          {/* Specs Row */}
          <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-xl bg-slate-50 text-slate-700 text-xs font-semibold mb-4 border border-slate-100">
            {property.bedrooms > 0 && (
              <div className="flex items-center gap-1.5">
                <Bed className="w-3.5 h-3.5 text-blue-600" />
                <span>{property.bedrooms} Beds</span>
              </div>
            )}
            {property.bathrooms > 0 && (
              <div className="flex items-center gap-1.5">
                <Bath className="w-3.5 h-3.5 text-blue-600" />
                <span>{property.bathrooms} Baths</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 col-span-1">
              <Square className="w-3.5 h-3.5 text-blue-600" />
              <span>{property.buildingSizeSqft.toLocaleString()} sqft</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 gap-2">
          {onOpenSchedule && (
            <button
              onClick={() => onOpenSchedule(property)}
              className="text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
            >
              Schedule Tour
            </button>
          )}

          <button
            onClick={() => onSelectProperty(property)}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-900 hover:bg-blue-600 text-white transition-colors flex items-center gap-1 cursor-pointer ml-auto"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
