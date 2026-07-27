import React, { useState } from "react";
import {
  Heart,
  Scale,
  Sparkles,
  User,
  Menu,
  X,
  PhoneCall,
  Globe,
  Briefcase,
  LogOut,
} from "lucide-react";
import { Currency } from "../types";
import { CityscapeLogo } from "./CityscapeLogo";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  savedCount: number;
  compareCount: number;
  onOpenCompare: () => void;
  onOpenAIConcierge: () => void;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
  onOpenAgentSignup?: () => void;
  onOpenAgentLogin?: () => void;
  onLogout?: () => void;
  userEmail?: string;
  isAdmin?: boolean;
  isAgent?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currency,
  setCurrency,
  savedCount,
  compareCount,
  onOpenCompare,
  onOpenAIConcierge,
  onOpenAuth,
  onOpenAdmin,
  onOpenAgentSignup,
  onOpenAgentLogin,
  onLogout,
  userEmail,
  isAdmin,
  isAgent,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "properties", label: "Properties" },
    { id: "about", label: "About Us" },
    { id: "agents", label: "Our Agents" },
    { id: "agent-registration", label: "Agent Sign Up" },
    ...(isAgent ? [{ id: "agent-dashboard", label: "Agent Dashboard" }] : []),
    { id: "services", label: "Services" },
    { id: "blog", label: "Insights & Blog" },
    { id: "contact", label: "Contact Us" },
  ];

  const handleNavItemClick = (itemId: string) => {
    if (itemId === "agent-registration") {
      if (onOpenAgentSignup) {
        onOpenAgentSignup();
      }
    } else {
      setActiveTab(itemId);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xs transition-all">
      {/* Top Notification & Contact Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5 text-blue-400" />
              <span>Direct Hotline: <strong className="text-white">+234 8102889090</strong></span>
            </span>
            <span className="hidden md:inline-block text-slate-600">|</span>
            <span className="hidden md:inline-block text-slate-300">
              CEO Office: <strong className="text-white">Akracy Akra</strong>
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Currency Switcher */}
            <div className="flex items-center gap-1 bg-slate-800 rounded px-2 py-0.5 border border-slate-700">
              <Globe className="w-3 h-3 text-blue-400" />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as Currency)}
                className="bg-transparent text-white font-medium focus:outline-hidden cursor-pointer text-xs"
              >
                <option value="NGN" className="bg-slate-900 text-white">
                  NGN (₦)
                </option>
                <option value="USD" className="bg-slate-900 text-white">
                  USD ($)
                </option>
                <option value="EUR" className="bg-slate-900 text-white">
                  EUR (€)
                </option>
                <option value="GBP" className="bg-slate-900 text-white">
                  GBP (£)
                </option>
              </select>
            </div>

            {/* Admin Quick Switch */}
            <button
              onClick={onOpenAdmin}
              className="text-xs text-amber-400 hover:text-amber-300 font-medium flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => {
            setActiveTab("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="cursor-pointer group hover:opacity-95 transition-opacity"
        >
          <CityscapeLogo variant="header" theme="light" />
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavItemClick(item.id)}
              className={`px-3 py-2 rounded-lg text-xs xl:text-sm font-medium transition-all cursor-pointer ${
                item.id === "agent-registration"
                  ? "text-blue-700 bg-blue-50/90 font-bold border border-blue-200 hover:bg-blue-100"
                  : activeTab === item.id
                  ? "text-blue-600 bg-blue-50 font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Header Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          {/* AI Concierge Trigger */}
          <button
            onClick={onOpenAIConcierge}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm hover:shadow-md hover:from-blue-700 hover:to-indigo-700 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>AI Concierge</span>
          </button>

          {/* Favorites Button */}
          <button
            onClick={() => setActiveTab("user")}
            className="relative p-2.5 rounded-xl text-slate-600 hover:text-blue-600 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Saved Properties"
          >
            <Heart className="w-5 h-5" />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {savedCount}
              </span>
            )}
          </button>

          {/* Compare Button */}
          <button
            onClick={onOpenCompare}
            className="relative p-2.5 rounded-xl text-slate-600 hover:text-blue-600 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Compare Properties"
          >
            <Scale className="w-5 h-5" />
            {compareCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {compareCount}
              </span>
            )}
          </button>

          {/* User Profile & Sign Out Controls */}
          {userEmail ? (
            <div className="flex items-center gap-1.5">
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2 px-3 py-2 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-semibold transition-all cursor-pointer"
                title={`Logged in as ${userEmail}`}
              >
                <User className="w-4 h-4 text-blue-600" />
                <span className="max-w-[110px] truncate">{userEmail}</span>
              </button>

              <button
                onClick={onLogout}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-200 bg-rose-50/80 text-rose-700 hover:bg-rose-100 hover:border-rose-300 text-xs font-bold transition-all cursor-pointer shadow-2xs"
                title="Sign Out of Account"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-600" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 text-slate-700 hover:border-blue-500 hover:text-blue-600 text-xs font-semibold transition-all cursor-pointer"
              title="Sign In with Google"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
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
              <span>Google Sign In</span>
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-6 py-4 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  handleNavItemClick(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  item.id === "agent-registration"
                    ? "text-blue-700 bg-blue-50 font-bold border border-blue-200"
                    : activeTab === item.id
                    ? "text-blue-600 bg-blue-50 font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  onOpenAIConcierge();
                  setMobileMenuOpen(false);
                }}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>AI Property Concierge</span>
              </button>

              <button
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
              >
                <User className="w-4 h-4" />
                <span>{userEmail ? "Account" : "Sign In"}</span>
              </button>
            </div>

            {userEmail && (
              <button
                onClick={() => {
                  if (onLogout) onLogout();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out ({userEmail})</span>
              </button>
            )}

            <button
              onClick={() => {
                onOpenAdmin();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer shadow-xs"
            >
              <Briefcase className="w-4 h-4" />
              <span>Open Admin Dashboard & Sales Tracker</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
