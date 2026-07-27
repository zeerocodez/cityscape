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
  userEmail?: string;
  isAdmin?: boolean;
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
  userEmail,
  isAdmin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "properties", label: "Properties" },
    { id: "about", label: "About Us" },
    { id: "agents", label: "Our Agents" },
    { id: "services", label: "Services" },
    { id: "blog", label: "Insights & Blog" },
    { id: "contact", label: "Contact Us" },
  ];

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
              onClick={() => setActiveTab(item.id)}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                activeTab === item.id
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

          {/* User Profile / Login */}
          <button
            onClick={onOpenAuth}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 text-slate-700 hover:border-blue-500 hover:text-blue-600 text-xs font-semibold transition-all cursor-pointer"
          >
            <User className="w-4 h-4 text-slate-500" />
            <span>{userEmail ? "My Account" : "Sign In"}</span>
          </button>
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
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === item.id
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
