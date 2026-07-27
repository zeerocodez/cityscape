import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from "lucide-react";
import { CityscapeLogo } from "../components/CityscapeLogo";

export const ContactPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Property Acquisition Inquiry");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          propertyTitle: subject,
          message,
        }),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitted(true);
    }
  };

  const offices = [
    {
      city: "Port Harcourt (Headquarters)",
      address: "Cityscape Tower, 14 Aba Road, GRA Phase 2, Port Harcourt, Rivers State",
      phone: "+234 8102889090",
      email: "akracyakra@gmail.com",
    },
    {
      city: "Lagos Office",
      address: "Suite 402, Victoria Plaza, Ozumba Mbadiwe Way, Victoria Island, Lagos",
      phone: "+234 8031234567",
      email: "lagos@cityscapeluxury.com",
    },
    {
      city: "Abuja Office",
      address: "10 Diplomatic Drive, Maitama District, Abuja FCT",
      phone: "+234 8098765432",
      email: "abuja@cityscapeluxury.com",
    },
    {
      city: "Benin City Office",
      address: "Cityscape House, Airport Road, GRA, Benin City, Edo State",
      phone: "+234 8112233445",
      email: "benin@cityscapeluxury.com",
    },
    {
      city: "Uyo Office",
      address: "22 Edet Akpan Avenue (4 Lane), Uyo, Akwa Ibom State",
      phone: "+234 8022334455",
      email: "uyo@cityscapeluxury.com",
    },
    {
      city: "Calabar Office",
      address: "8 Mary Slessor Avenue, Calabar, Cross River State",
      phone: "+234 8055667788",
      email: "calabar@cityscapeluxury.com",
    },
  ];

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
          Direct Communications
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Connect With CITYSCAPE Headquarters
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Our senior partners and CEO Akracy Akra are available for private consultations and site inspections.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-200/80 shadow-lg space-y-6">
          <h2 className="text-xl font-bold text-slate-900">Send Private Message</h2>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-3">
              <div className="flex items-center gap-2 font-bold text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Message Received</span>
              </div>
              <p className="text-xs leading-relaxed">
                Thank you for contacting CITYSCAPE LUXURY PROPERTIES. Your inquiry has been routed directly to the executive client manager. We will respond within 2 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chief Gabriel Oladipo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. gabriel@investments.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+234 803 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Inquiry Purpose</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-hidden focus:border-blue-600 cursor-pointer"
                  >
                    <option value="Property Acquisition Inquiry">Property Acquisition Inquiry</option>
                    <option value="Listing a Property For Sale">Listing a Property For Sale</option>
                    <option value="Joint Venture Land Development">Joint Venture Land Development</option>
                    <option value="Legal Title Verification">Legal Title Verification</option>
                    <option value="Direct Consultation with CEO">Direct Consultation with CEO</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Detailed Message *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your property requirements, target city, budget, or private inspection preferences..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-hidden focus:border-blue-600 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-600/30"
              >
                <Send className="w-4 h-4" />
                <span>Submit Direct Inquiry</span>
              </button>
            </form>
          )}
        </div>

        {/* CEO Quick Contact Card */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-slate-950 text-white space-y-4 shadow-xl border border-slate-800 flex flex-col items-center text-center">
            <CityscapeLogo variant="footer" theme="dark" showWebsite={true} />

            <div className="pt-2 border-t border-slate-800 w-full space-y-3">
              <span className="text-[10px] font-extrabold text-amber-400 uppercase tracking-widest block">
                Executive Headquarters Contact
              </span>
              <h3 className="text-lg font-bold text-white">CEO Akracy Akra</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                For high-value off-market acquisitions (₦500M+) or confidential corporate advisory, contact CEO Akracy Akra directly.
              </p>
            </div>

            <div className="space-y-3 pt-2 text-xs w-full">
              <a
                href="tel:+2348102889090"
                className="flex items-center justify-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>+234 8102889090</span>
              </a>

              <a
                href="https://wa.me/2348102889090?text=Hello%20CEO%20Akracy%20Akra,%20I%20am%20interested%20in%20a%20private%20property%20consultation."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 p-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors font-bold"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat with CEO on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Regional Offices Directory */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 text-center">
          Our Regional Offices & Hubs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offices.map((office, idx) => (
            <div key={idx} className="p-6 bg-white rounded-3xl border border-slate-200/80 space-y-3 shadow-xs">
              <h3 className="font-bold text-slate-900 text-base">{office.city}</h3>
              <p className="text-xs text-slate-600 leading-relaxed flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>{office.address}</span>
              </p>
              <div className="pt-2 border-t border-slate-100 text-xs font-semibold text-slate-700 space-y-1">
                <p>Tel: {office.phone}</p>
                <p>Email: {office.email}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
