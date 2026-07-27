import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { PropertiesPage } from "./pages/PropertiesPage";
import { AboutPage } from "./pages/AboutPage";
import { AgentsPage } from "./pages/AgentsPage";
import { ServicesPage } from "./pages/ServicesPage";
import { BlogPage } from "./pages/BlogPage";
import { ContactPage } from "./pages/ContactPage";
import { CareersPage } from "./pages/CareersPage";
import { FaqPage } from "./pages/FaqPage";
import { LegalPages } from "./pages/LegalPages";
import { UserDashboard } from "./components/UserDashboard";
import { AdminDashboard } from "./components/AdminDashboard";
import { PropertyDetailsModal } from "./components/PropertyDetailsModal";
import { PropertyCompareModal } from "./components/PropertyCompareModal";
import { AppointmentModal } from "./components/AppointmentModal";
import { AIAssistantModal } from "./components/AIAssistantModal";
import { Property, Currency, FilterState } from "./types";
import { MOCK_PROPERTIES } from "./data/mockData";
import { X, Lock, Mail, User, CheckCircle2, ArrowRight } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [currency, setCurrency] = useState<Currency>("NGN");

  // Global Properties State (Persisted in localStorage so Admin Edits persist across all pages)
  const [properties, setProperties] = useState<Property[]>(() => {
    try {
      const stored = localStorage.getItem("cityscape_properties_v2");
      return stored ? JSON.parse(stored) : MOCK_PROPERTIES;
    } catch {
      return MOCK_PROPERTIES;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cityscape_properties_v2", JSON.stringify(properties));
    } catch (err) {
      console.error(err);
    }
  }, [properties]);

  const handleAddProperty = (newProp: Property) => {
    setProperties((prev) => [newProp, ...prev]);
  };

  const handleUpdateProperty = (updatedProp: Property) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === updatedProp.id ? updatedProp : p))
    );
  };

  const handleDeleteProperty = (id: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
  };

  const handleToggleFeatured = (id: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isFeatured: !p.isFeatured } : p))
    );
  };

  // Saved Favorites State
  const [savedPropertyIds, setSavedPropertyIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem("cityscape_saved");
      return stored ? JSON.parse(stored) : ["prop-1", "prop-3"];
    } catch {
      return ["prop-1", "prop-3"];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cityscape_saved", JSON.stringify(savedPropertyIds));
    } catch (err) {
      console.error(err);
    }
  }, [savedPropertyIds]);

  const handleToggleSave = (id: string) => {
    setSavedPropertyIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Compare List State (Up to 3 properties)
  const [compareList, setCompareList] = useState<Property[]>([]);

  const handleToggleCompare = (property: Property) => {
    setCompareList((prev) => {
      const exists = prev.some((p) => p.id === property.id);
      if (exists) {
        return prev.filter((p) => p.id !== property.id);
      } else {
        if (prev.length >= 3) {
          alert("You can compare up to 3 properties simultaneously.");
          return prev;
        }
        return [...prev, property];
      }
    });
  };

  // Active Filters State
  const [appliedFilters, setAppliedFilters] = useState<FilterState>({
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

  const handleUpdateFilters = (newFilters: Partial<FilterState>) => {
    setAppliedFilters((prev) => ({ ...prev, ...newFilters }));
  };

  // Modals State
  const [selectedPropertyForModal, setSelectedPropertyForModal] = useState<Property | null>(null);
  const [selectedPropertyForSchedule, setSelectedPropertyForSchedule] = useState<Property | null>(null);
  const [isAIConciergeOpen, setIsAIConciergeOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // User Auth State
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [authEmailInput, setAuthEmailInput] = useState("");
  const [authPasswordInput, setAuthPasswordInput] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (authEmailInput.trim()) {
      setUserEmail(authEmailInput);
      setIsAuthModalOpen(false);
      setActiveTab("user");
    }
  };

  const handleLogout = () => {
    setUserEmail(null);
    setActiveTab("home");
  };

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Sticky Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currency={currency}
        setCurrency={setCurrency}
        savedCount={savedPropertyIds.length}
        compareCount={compareList.length}
        onOpenCompare={() => setIsCompareModalOpen(true)}
        onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
        userEmail={userEmail}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenAdmin={() => setActiveTab("admin")}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeTab === "home" && (
          <HomePage
            properties={properties}
            currency={currency}
            savedPropertyIds={savedPropertyIds}
            onToggleSave={handleToggleSave}
            compareList={compareList}
            onToggleCompare={handleToggleCompare}
            onSelectProperty={setSelectedPropertyForModal}
            onOpenSchedule={setSelectedPropertyForSchedule}
            onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
            setActiveTab={setActiveTab}
            onApplyFilters={handleUpdateFilters}
          />
        )}

        {activeTab === "properties" && (
          <PropertiesPage
            properties={properties}
            currency={currency}
            savedPropertyIds={savedPropertyIds}
            onToggleSave={handleToggleSave}
            compareList={compareList}
            onToggleCompare={handleToggleCompare}
            onSelectProperty={setSelectedPropertyForModal}
            onOpenSchedule={setSelectedPropertyForSchedule}
            appliedFilters={appliedFilters}
            onUpdateFilters={handleUpdateFilters}
          />
        )}

        {activeTab === "about" && <AboutPage />}

        {activeTab === "agents" && <AgentsPage />}

        {activeTab === "services" && <ServicesPage />}

        {activeTab === "blog" && <BlogPage />}

        {activeTab === "contact" && <ContactPage />}

        {activeTab === "careers" && <CareersPage />}

        {activeTab === "faq" && <FaqPage />}

        {activeTab === "privacy" && <LegalPages />}

        {activeTab === "user" && (
          <UserDashboard
            userEmail={userEmail || undefined}
            savedPropertyIds={savedPropertyIds}
            onToggleSave={handleToggleSave}
            currency={currency}
            onSelectProperty={setSelectedPropertyForModal}
            onOpenSchedule={setSelectedPropertyForSchedule}
            onLogout={handleLogout}
          />
        )}

        {activeTab === "admin" && (
          <AdminDashboard
            properties={properties}
            currency={currency}
            onSelectProperty={setSelectedPropertyForModal}
            onAddProperty={handleAddProperty}
            onUpdateProperty={handleUpdateProperty}
            onDeleteProperty={handleDeleteProperty}
            onToggleFeatured={handleToggleFeatured}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Global Property Details Modal */}
      <PropertyDetailsModal
        property={selectedPropertyForModal}
        currency={currency}
        onClose={() => setSelectedPropertyForModal(null)}
        isSaved={selectedPropertyForModal ? savedPropertyIds.includes(selectedPropertyForModal.id) : false}
        onToggleSave={handleToggleSave}
        onOpenSchedule={setSelectedPropertyForSchedule}
      />

      {/* Global Comparison Modal */}
      <PropertyCompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        compareList={compareList}
        onRemoveFromCompare={(id) =>
          setCompareList((prev) => prev.filter((p) => p.id !== id))
        }
        currency={currency}
        onSelectProperty={setSelectedPropertyForModal}
      />

      {/* Global Appointment Booking Modal */}
      <AppointmentModal
        property={selectedPropertyForSchedule}
        isOpen={!!selectedPropertyForSchedule}
        onClose={() => setSelectedPropertyForSchedule(null)}
      />

      {/* Global AI Property Concierge Assistant Modal */}
      <AIAssistantModal
        isOpen={isAIConciergeOpen}
        onClose={() => setIsAIConciergeOpen(false)}
        currency={currency}
        onSelectProperty={setSelectedPropertyForModal}
      />

      {/* Client Sign In Modal */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-slate-200 relative my-auto space-y-6">
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest">
                VIP Investor Access
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-1">
                Sign In to Cityscape Portal
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Access your saved property shortlists, uploaded titles, and inspection history.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. client@investor.com"
                    value={authEmailInput}
                    onChange={(e) => setAuthEmailInput(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={authPasswordInput}
                    onChange={(e) => setAuthPasswordInput(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Authenticate Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
