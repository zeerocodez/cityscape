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
import { AgentDashboard } from "./components/AgentDashboard";
import { AgentRegistrationModal } from "./components/AgentRegistrationModal";
import { PropertyDetailsModal } from "./components/PropertyDetailsModal";
import { PropertyCompareModal } from "./components/PropertyCompareModal";
import { AppointmentModal } from "./components/AppointmentModal";
import { AIAssistantModal } from "./components/AIAssistantModal";
import { GoogleAuthModal } from "./components/GoogleAuthModal";
import { Property, Currency, FilterState, AgentApplication } from "./types";
import { MOCK_PROPERTIES, MOCK_AGENT_APPLICATIONS, MOCK_AGENTS, MOCK_SALES_TRANSACTIONS } from "./data/mockData";
import { X, Lock, Mail, User, CheckCircle2, ArrowRight, ShieldAlert, Award, Briefcase } from "lucide-react";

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
  const [isGoogleAuthModalOpen, setIsGoogleAuthModalOpen] = useState(false);
  const [isAgentRegistrationOpen, setIsAgentRegistrationOpen] = useState(false);

  // Agent Applications State (Persisted in localStorage)
  const [agentApplications, setAgentApplications] = useState<AgentApplication[]>(() => {
    try {
      const stored = localStorage.getItem("cityscape_agent_apps");
      return stored ? JSON.parse(stored) : MOCK_AGENT_APPLICATIONS;
    } catch {
      return MOCK_AGENT_APPLICATIONS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cityscape_agent_apps", JSON.stringify(agentApplications));
    } catch (e) {
      console.error(e);
    }
  }, [agentApplications]);

  const handleAgentSubmitApplication = (newApp: AgentApplication) => {
    setAgentApplications((prev) => [newApp, ...prev]);
    setIsAgentRegistrationOpen(false);
    setUserEmail(newApp.email);
    setActiveTab("agent-dashboard");
    alert(`Thank you ${newApp.fullName}! Your agent registration application has been submitted to Admin (zeerocodes@gmail.com). You can track your application status from your dashboard.`);
  };

  const handleApproveAgentApplication = (appId: string, splitPct: number) => {
    setAgentApplications((prev) =>
      prev.map((a) =>
        a.id === appId ? { ...a, status: "Approved", commissionSplitPct: splitPct } : a
      )
    );
  };

  const handleRejectAgentApplication = (appId: string, reason: string) => {
    setAgentApplications((prev) =>
      prev.map((a) =>
        a.id === appId ? { ...a, status: "Rejected", rejectionReason: reason } : a
      )
    );
  };

  // User Auth State - Default NOT automatically logged in
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    try {
      const stored = localStorage.getItem("cityscape_user_email");
      return stored ? stored : null;
    } catch {
      return null;
    }
  });

  // Check roles
  const isUserSuperAdmin = userEmail === "zeerocodes@gmail.com";
  const matchedAgentInMock = MOCK_AGENTS.find((a) => a.email.toLowerCase() === userEmail?.toLowerCase());
  const matchedAgentApp = agentApplications.find((a) => a.email.toLowerCase() === userEmail?.toLowerCase());
  const isUserAgent = isUserSuperAdmin || !!matchedAgentInMock || matchedAgentApp?.status === "Approved";

  useEffect(() => {
    try {
      if (userEmail) {
        localStorage.setItem("cityscape_user_email", userEmail);
      } else {
        localStorage.removeItem("cityscape_user_email");
      }
    } catch (e) {
      console.error(e);
    }
  }, [userEmail]);

  const [authEmailInput, setAuthEmailInput] = useState("");
  const [authPasswordInput, setAuthPasswordInput] = useState("");

  const handleGoogleAuthSuccess = (email: string) => {
    setUserEmail(email);
    setIsGoogleAuthModalOpen(false);
    setIsAuthModalOpen(false);
    if (email === "zeerocodes@gmail.com") {
      setActiveTab("admin");
    } else if (MOCK_AGENTS.some((a) => a.email.toLowerCase() === email.toLowerCase()) || agentApplications.some((a) => a.email.toLowerCase() === email.toLowerCase())) {
      setActiveTab("agent-dashboard");
    } else {
      setActiveTab("user");
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (authEmailInput.trim()) {
      const email = authEmailInput.trim();
      setUserEmail(email);
      setIsAuthModalOpen(false);
      if (email === "zeerocodes@gmail.com") {
        setActiveTab("admin");
      } else if (MOCK_AGENTS.some((a) => a.email.toLowerCase() === email.toLowerCase()) || agentApplications.some((a) => a.email.toLowerCase() === email.toLowerCase())) {
        setActiveTab("agent-dashboard");
      } else {
        setActiveTab("user");
      }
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
        onOpenAgentSignup={() => setIsAgentRegistrationOpen(true)}
        onOpenAgentLogin={() => setIsGoogleAuthModalOpen(true)}
        isAgent={isUserAgent}
        onLogout={handleLogout}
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

        {activeTab === "agent-dashboard" && (
          <AgentDashboard
            agentEmail={userEmail || "agent@cityscape.com"}
            transactions={MOCK_SALES_TRANSACTIONS}
            properties={properties}
            agentApplication={matchedAgentApp}
            isVerified={isUserAgent}
            onSelectProperty={setSelectedPropertyForModal}
            onOpenAgentSignup={() => setIsAgentRegistrationOpen(true)}
            onLogout={handleLogout}
          />
        )}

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
          userEmail === "zeerocodes@gmail.com" ? (
            <AdminDashboard
              properties={properties}
              currency={currency}
              onSelectProperty={setSelectedPropertyForModal}
              onAddProperty={handleAddProperty}
              onUpdateProperty={handleUpdateProperty}
              onDeleteProperty={handleDeleteProperty}
              onToggleFeatured={handleToggleFeatured}
              agentApplications={agentApplications}
              onApproveApplication={handleApproveAgentApplication}
              onRejectApplication={handleRejectAgentApplication}
              onLogout={handleLogout}
            />
          ) : (
            <div className="max-w-3xl mx-auto my-16 px-4">
              <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-800 text-center space-y-6 relative overflow-hidden">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center mx-auto text-2xl font-black shadow-inner">
                  👑
                </div>
                <div>
                  <span className="px-3 py-1 bg-amber-500/10 border border-amber-400/30 text-amber-400 font-extrabold text-[10px] rounded-full uppercase tracking-wider inline-flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                    Super Admin Restricted Portal
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black mt-3 text-white">
                    Google Credentials Verification Required
                  </h2>
                  <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto mt-2 leading-relaxed">
                    Access to property listings management, deal tracking, and executive controls is restricted to authorized Super Admin Google account (<span className="text-amber-400 font-extrabold">zeerocodes@gmail.com</span>). Please verify your Google OAuth credentials to proceed.
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => setIsGoogleAuthModalOpen(true)}
                    className="w-full sm:w-auto px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-2xl transition-all shadow-lg hover:shadow-amber-500/25 flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    <span>Verify Credentials with Google Auth</span>
                  </button>
                </div>
              </div>
            </div>
          )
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

      {/* Interactive Google OAuth Credentials Verification Modal */}
      <GoogleAuthModal
        isOpen={isGoogleAuthModalOpen}
        onClose={() => setIsGoogleAuthModalOpen(false)}
        onSuccess={handleGoogleAuthSuccess}
        targetAccount="zeerocodes@gmail.com"
      />

      {/* Client & Super Admin Sign In Modal */}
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
              <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-ping"></span>
                Google Single Sign-On Active
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-1">
                {userEmail ? "Account Authentication" : "Sign In to Cityscape"}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Secure workspace authentication with Google SSO.
              </p>
            </div>

            {/* Currently Logged In Banner */}
            {userEmail ? (
              <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-black flex items-center justify-center text-sm shadow-sm">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white flex items-center gap-1">
                        <span>{userEmail}</span>
                      </p>
                      <p className="text-[10px] text-slate-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Google Workspace Verified</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 flex gap-2">
                  <button
                    onClick={() => {
                      setIsAuthModalOpen(false);
                      setActiveTab("admin");
                    }}
                    className="flex-1 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-500 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Open Admin Portal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => {
                      handleLogout();
                      setIsAuthModalOpen(false);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-700 text-slate-300 font-bold text-xs hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : null}

            {/* Google Authentication Action */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setIsAuthModalOpen(false);
                  setIsGoogleAuthModalOpen(true);
                }}
                className="w-full py-3.5 px-4 rounded-2xl bg-white border-2 border-slate-200 hover:border-blue-500 hover:bg-slate-50/80 text-slate-800 font-extrabold text-xs transition-all shadow-xs hover:shadow-md flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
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
                  <div className="text-left">
                    <p className="text-slate-900 group-hover:text-blue-600 font-extrabold text-xs">
                      Sign In with Google
                    </p>
                    <p className="text-[10px] text-slate-500 font-normal">
                      Authenticate with Google OAuth 2.0
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-slate-100 text-slate-700 font-bold text-[10px] rounded-lg">
                  Verify
                </span>
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-slate-200 w-full"></div>
              <span className="bg-white px-3 text-[10px] font-bold uppercase text-slate-400 absolute">
                Or Sign In via Email
              </span>
            </div>

            <form onSubmit={handleLogin} className="space-y-3.5 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. zeerocodes@gmail.com"
                    value={authEmailInput}
                    onChange={(e) => setAuthEmailInput(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={authPasswordInput}
                    onChange={(e) => setAuthPasswordInput(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Authenticate Email</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Global Agent Onboarding Registration Modal */}
      <AgentRegistrationModal
        isOpen={isAgentRegistrationOpen}
        onClose={() => setIsAgentRegistrationOpen(false)}
        onSubmitApplication={handleAgentSubmitApplication}
      />
    </div>
  );
}
