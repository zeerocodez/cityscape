import React from "react";
import { X, Check, Trash2, ArrowRight } from "lucide-react";
import { Property, Currency } from "../types";
import { formatPrice } from "../utils/formatters";

interface PropertyCompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  compareList: Property[];
  onRemoveFromCompare: (id: string) => void;
  currency: Currency;
  onSelectProperty: (property: Property) => void;
}

export const PropertyCompareModal: React.FC<PropertyCompareModalProps> = ({
  isOpen,
  onClose,
  compareList,
  onRemoveFromCompare,
  currency,
  onSelectProperty,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative my-auto">
        {/* Header */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Property Comparison Matrix
            </h3>
            <p className="text-xs text-slate-500">
              Comparing {compareList.length} selected properties
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {compareList.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm text-slate-500">
                No properties added for comparison yet.
              </p>
              <p className="text-xs text-slate-400">
                Click the comparison icon on any property card to add up to 3 properties.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="p-4 w-48 text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-50">
                      Feature / Specs
                    </th>
                    {compareList.map((p) => (
                      <th key={p.id} className="p-4 w-72 align-top">
                        <div className="space-y-3 relative">
                          <button
                            onClick={() => onRemoveFromCompare(p.id)}
                            className="absolute -top-2 -right-2 p-1.5 rounded-full bg-rose-100 text-rose-600 hover:bg-rose-200 transition-colors cursor-pointer"
                            title="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <img
                            src={p.images[0]}
                            alt={p.title}
                            className="w-full h-36 object-cover rounded-xl"
                          />
                          <div>
                            <h4 className="font-bold text-sm text-slate-900 line-clamp-1">
                              {p.title}
                            </h4>
                            <span className="text-lg font-black text-blue-600 block mt-0.5">
                              {formatPrice(p.priceUSD, currency)}
                            </span>
                          </div>
                          <button
                            onClick={() => {
                              onSelectProperty(p);
                              onClose();
                            }}
                            className="w-full py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <span>Inspect Property</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-xs text-slate-700 divide-y divide-slate-100">
                  <tr>
                    <td className="p-4 font-semibold text-slate-900 bg-slate-50">Location</td>
                    {compareList.map((p) => (
                      <td key={p.id} className="p-4">{p.city}, {p.stateRegion}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-900 bg-slate-50">Property Type</td>
                    {compareList.map((p) => (
                      <td key={p.id} className="p-4">{p.type} ({p.category})</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-900 bg-slate-50">Status</td>
                    {compareList.map((p) => (
                      <td key={p.id} className="p-4 font-bold text-blue-600">{p.status}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-900 bg-slate-50">Bedrooms</td>
                    {compareList.map((p) => (
                      <td key={p.id} className="p-4">{p.bedrooms} Beds</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-900 bg-slate-50">Bathrooms</td>
                    {compareList.map((p) => (
                      <td key={p.id} className="p-4">{p.bathrooms} Baths</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-900 bg-slate-50">Building Size</td>
                    {compareList.map((p) => (
                      <td key={p.id} className="p-4">{p.buildingSizeSqft.toLocaleString()} sq ft</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-900 bg-slate-50">Land Size</td>
                    {compareList.map((p) => (
                      <td key={p.id} className="p-4">{p.landSizeSqft.toLocaleString()} sq ft</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-900 bg-slate-50">Garages</td>
                    {compareList.map((p) => (
                      <td key={p.id} className="p-4">{p.garages} Cars</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold text-slate-900 bg-slate-50">Year Built</td>
                    {compareList.map((p) => (
                      <td key={p.id} className="p-4">{p.yearBuilt}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
