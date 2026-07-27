import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";
import { CityscapeLogo } from "./CityscapeLogo";

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSuccess(true);
      setNewsletterEmail("");
      setTimeout(() => setNewsletterSuccess(false), 5000);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div
              onClick={() => setActiveTab("home")}
              className="cursor-pointer group inline-block"
            >
              <CityscapeLogo variant="header" theme="dark" />
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              CITYSCAPE LUXURY PROPERTIES is West Africa and global premier real estate firm, delivering bespoke residential acquisitions, commercial investments, and luxury portfolio management.
            </p>

            <div className="pt-2 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400" />
                <span>+234 8102889090 | +234 8102938471</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400" />
                <span>akracyakra@gmail.com</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <span>
                  <strong>Key Hubs:</strong> Port Harcourt, Benin City, Lagos, Uyo, Calabar, Abuja.
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Company & Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  onClick={() => setActiveTab("home")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("properties")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Browse Properties
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("about")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Our Firm
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("agents")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Meet Our Team
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("services")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Real Estate Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("blog")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Market Insights & Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("admin")}
                  className="text-amber-400 font-bold hover:text-amber-300 transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>Admin & Sales Portal</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Property Categories */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Property Portfolios
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  onClick={() => setActiveTab("properties")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Waterfront Mansions
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("properties")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Sky High Penthouses
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("properties")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Golf & Country Villas
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("properties")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Commercial Towers
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("properties")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Verified Prime Lands
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab("properties")}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Executive Short-Lets
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Private Intelligence
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Subscribe to receive off-market luxury listings, private estate releases, and market research.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-slate-900 text-white placeholder-slate-500 text-xs px-3.5 py-2.5 rounded-lg border border-slate-800 focus:outline-hidden focus:border-blue-500 transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              {newsletterSuccess && (
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-medium pt-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Subscribed! Welcome to Cityscape VIP.</span>
                </div>
              )}
            </form>

            <div className="pt-6 flex items-center gap-3">
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CITYSCAPE LUXURY PROPERTIES. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setActiveTab("privacy")}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setActiveTab("terms")}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              onClick={() => setActiveTab("faq")}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              FAQ
            </button>
            <button
              onClick={() => setActiveTab("careers")}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Careers
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
