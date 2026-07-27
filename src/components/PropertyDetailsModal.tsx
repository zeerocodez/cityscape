import React, { useState } from "react";
import {
  X,
  Bed,
  Bath,
  Square,
  Car,
  MapPin,
  Calendar,
  Share2,
  Heart,
  Printer,
  Download,
  Phone,
  Mail,
  CheckCircle2,
  Calculator,
  Compass,
  FileText,
  Building,
  ShieldCheck,
  Send,
  MessageSquare,
} from "lucide-react";
import { Property, Currency, Agent } from "../types";
import { MOCK_AGENTS } from "../data/mockData";
import { formatPrice, formatSqftToSqm } from "../utils/formatters";

interface PropertyDetailsModalProps {
  property: Property | null;
  currency: Currency;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenSchedule: (property: Property) => void;
}

export const PropertyDetailsModal: React.FC<PropertyDetailsModalProps> = ({
  property,
  currency,
  onClose,
  isSaved,
  onToggleSave,
  onOpenSchedule,
}) => {
  if (!property) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<"overview" | "features" | "mortgage" | "agent">("overview");

  // Agent lookup
  const agent: Agent =
    MOCK_AGENTS.find((a) => a.id === property.agentId) || MOCK_AGENTS[0];

  // Mortgage Calculator state
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanYears, setLoanYears] = useState(25);

  const propertyPriceConverted = property.priceUSD;
  const loanAmount = propertyPriceConverted * (1 - downPaymentPercent / 100);
  const monthlyInterestRate = interestRate / 100 / 12;
  const totalMonths = loanYears * 12;
  const monthlyPayment =
    monthlyInterestRate > 0
      ? (loanAmount *
          (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalMonths))) /
        (Math.pow(1 + monthlyInterestRate, totalMonths) - 1)
      : loanAmount / totalMonths;

  // Inquiry Form State
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState(
    `Hello ${agent.name}, I would like more information regarding '${property.title}' (${property.address}).`
  );
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const handleSendInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId: property.id,
          propertyTitle: property.title,
          name: inquiryName,
          email: inquiryEmail,
          phone: inquiryPhone,
          message: inquiryMessage,
        }),
      });
      setInquirySubmitted(true);
    } catch (err) {
      console.error(err);
      setInquirySubmitted(true);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: property.subtitle,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Property link copied to clipboard!");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 relative my-auto">
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
              ID: {property.id.toUpperCase()}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              Listed on {property.createdDate}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleSave(property.id)}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isSaved
                  ? "bg-rose-500 text-white border-rose-500"
                  : "border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
              title="Save Property"
            >
              <Heart className={`w-4 h-4 ${isSaved ? "fill-white" : ""}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Share Property"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={handlePrint}
              className="p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Print Brochure"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Content */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Main Title & Price Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-600 text-white uppercase tracking-wider">
                  {property.status}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {property.type} • {property.category}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {property.title}
              </h1>
              <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <span>{property.address}, {property.city}, {property.stateRegion}, {property.country}</span>
              </p>
            </div>

            <div className="text-left md:text-right shrink-0">
              <span className="text-xs text-slate-400 uppercase tracking-widest font-bold block">
                Offered At
              </span>
              <span className="text-3xl sm:text-4xl font-black text-slate-900">
                {formatPrice(property.priceUSD, currency)}
              </span>
            </div>
          </div>

          {/* Photo Gallery Grid */}
          <div className="space-y-3">
            <div className="relative h-96 sm:h-[450px] rounded-2xl overflow-hidden bg-slate-950 group">
              <img
                src={property.images[activeImageIndex]}
                alt={property.title}
                className="w-full h-full object-cover transition-all duration-300"
              />
              <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700">
                Image {activeImageIndex + 1} of {property.images.length}
              </div>
            </div>

            {/* Thumbnail Selector */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {property.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-24 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? "border-blue-600 ring-2 ring-blue-600/30"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Specs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
            <div className="p-2">
              <span className="text-xs text-slate-400 font-medium block">Bedrooms</span>
              <div className="flex items-center justify-center gap-1.5 text-lg font-bold text-slate-900 mt-0.5">
                <Bed className="w-5 h-5 text-blue-600" />
                <span>{property.bedrooms}</span>
              </div>
            </div>
            <div className="p-2">
              <span className="text-xs text-slate-400 font-medium block">Bathrooms</span>
              <div className="flex items-center justify-center gap-1.5 text-lg font-bold text-slate-900 mt-0.5">
                <Bath className="w-5 h-5 text-blue-600" />
                <span>{property.bathrooms}</span>
              </div>
            </div>
            <div className="p-2">
              <span className="text-xs text-slate-400 font-medium block">Garages</span>
              <div className="flex items-center justify-center gap-1.5 text-lg font-bold text-slate-900 mt-0.5">
                <Car className="w-5 h-5 text-blue-600" />
                <span>{property.garages}</span>
              </div>
            </div>
            <div className="p-2">
              <span className="text-xs text-slate-400 font-medium block">Building Area</span>
              <div className="flex items-center justify-center gap-1.5 text-sm font-bold text-slate-900 mt-1">
                <Square className="w-4 h-4 text-blue-600" />
                <span>{property.buildingSizeSqft.toLocaleString()} sqft</span>
              </div>
            </div>
            <div className="p-2 col-span-2 sm:col-span-1">
              <span className="text-xs text-slate-400 font-medium block">Year Built</span>
              <div className="flex items-center justify-center gap-1.5 text-lg font-bold text-slate-900 mt-0.5">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span>{property.yearBuilt}</span>
              </div>
            </div>
          </div>

          {/* Main Layout Grid: Left Content & Right Agent/Inquiry Form */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Tabs */}
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "overview"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  Overview & Details
                </button>
                <button
                  onClick={() => setActiveTab("features")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "features"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  Amenities & Specs
                </button>
                <button
                  onClick={() => setActiveTab("mortgage")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "mortgage"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  Mortgage Estimator
                </button>
              </div>

              {/* Tab 1: Overview */}
              {activeTab === "overview" && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      Property Description
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                      {property.description}
                    </p>
                  </div>

                  {/* Highlights Grid */}
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                      Architectural Highlights
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {property.features.map((feat, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 text-slate-800 text-xs font-semibold border border-slate-100"
                        >
                          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Nearby Points of Interest */}
                  {property.nearbyPlaces && (
                    <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-100">
                      <h3 className="text-sm font-bold text-blue-900 uppercase tracking-wider mb-3">
                        Neighborhood & Proximity
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                        {property.nearbyPlaces.schools && (
                          <div>
                            <strong className="text-blue-950">Schools: </strong>
                            {property.nearbyPlaces.schools}
                          </div>
                        )}
                        {property.nearbyPlaces.hospitals && (
                          <div>
                            <strong className="text-blue-950">Hospitals: </strong>
                            {property.nearbyPlaces.hospitals}
                          </div>
                        )}
                        {property.nearbyPlaces.shopping && (
                          <div>
                            <strong className="text-blue-950">Shopping: </strong>
                            {property.nearbyPlaces.shopping}
                          </div>
                        )}
                        {property.nearbyPlaces.airports && (
                          <div>
                            <strong className="text-blue-950">Airports: </strong>
                            {property.nearbyPlaces.airports}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Amenities */}
              {activeTab === "features" && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    Included Amenities & Features
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {property.amenities.map((amenity, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-800 text-xs font-semibold"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Land & Building Specs */}
                  <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                      Dimensional Specifications
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-slate-400">Land Area:</span>
                        <p className="font-bold text-white text-sm">
                          {formatSqftToSqm(property.landSizeSqft)}
                        </p>
                      </div>
                      <div>
                        <span className="text-slate-400">Building Footprint:</span>
                        <p className="font-bold text-white text-sm">
                          {formatSqftToSqm(property.buildingSizeSqft)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Mortgage Estimator */}
              {activeTab === "mortgage" && (
                <div className="space-y-6 animate-in fade-in duration-200 p-6 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 text-slate-900">
                    <Calculator className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-bold">Estimated Monthly Repayment</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">
                        Down Payment ({downPaymentPercent}%)
                      </label>
                      <input
                        type="range"
                        min="10"
                        max="50"
                        value={downPaymentPercent}
                        onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                        className="w-full accent-blue-600"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">
                        Interest Rate ({interestRate}%)
                      </label>
                      <input
                        type="range"
                        min="2"
                        max="18"
                        step="0.5"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="w-full accent-blue-600"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-600 block mb-1">
                        Loan Tenure ({loanYears} Years)
                      </label>
                      <input
                        type="range"
                        min="5"
                        max="30"
                        step="5"
                        value={loanYears}
                        onChange={(e) => setLoanYears(Number(e.target.value))}
                        className="w-full accent-blue-600"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-slate-500 font-medium block">
                        Estimated Monthly Repayment:
                      </span>
                      <span className="text-2xl font-black text-blue-600">
                        {formatPrice(monthlyPayment, currency)} / month
                      </span>
                    </div>

                    <button
                      onClick={() => onOpenSchedule(property)}
                      className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      Apply For Advisory
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Agent Card & Contact Box */}
            <div className="space-y-6">
              {/* Assigned Agent Box */}
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-4 shadow-lg border border-slate-800">
                <div className="flex items-center gap-3">
                  <img
                    src={agent.photo}
                    alt={agent.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-blue-500"
                  />
                  <div>
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                      Listing Advisor
                    </span>
                    <h4 className="text-base font-bold text-white">{agent.name}</h4>
                    <p className="text-xs text-slate-400">{agent.position}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {agent.bio}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
                  <a
                    href={`tel:${agent.phone}`}
                    className="flex items-center gap-2.5 text-slate-200 hover:text-blue-400 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-blue-400" />
                    <span>{agent.phone}</span>
                  </a>
                  <a
                    href={`mailto:${agent.email}`}
                    className="flex items-center gap-2.5 text-slate-200 hover:text-blue-400 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-blue-400" />
                    <span>{agent.email}</span>
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a
                    href={`https://wa.me/${agent.whatsapp.replace(/[^0-9]/g, "")}?text=Hello%20${encodeURIComponent(
                      agent.name
                    )},%20I%20am%20interested%20in%20'${encodeURIComponent(property.title)}'`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    onClick={() => onOpenSchedule(property)}
                    className="px-3 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Tour</span>
                  </button>
                </div>
              </div>

              {/* Direct Enquiry Form */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Request Private Information
                </h4>

                {inquirySubmitted ? (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs space-y-2">
                    <div className="flex items-center gap-2 font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Inquiry Sent Successfully!</span>
                    </div>
                    <p>
                      An executive property consultant will contact you shortly via email or phone.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSendInquiry} className="space-y-3">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Your Full Name *"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-hidden focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        required
                        placeholder="Your Email Address *"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-hidden focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number *"
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-hidden focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <textarea
                        rows={3}
                        value={inquiryMessage}
                        onChange={(e) => setInquiryMessage(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-hidden focus:border-blue-600 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Direct Enquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
