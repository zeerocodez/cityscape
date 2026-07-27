import React, { useState } from "react";
import {
  X,
  ShieldCheck,
  CheckCircle2,
  FileText,
  User,
  Mail,
  Phone,
  Briefcase,
  Award,
  MapPin,
  Camera,
  PenTool,
  Lock,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { AgentApplication } from "../types";
import { CITYSCAPE_SOP_AGREEMENT, PROPERTY_LOCATIONS } from "../data/mockData";

interface AgentRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitApplication: (app: AgentApplication) => void;
}

export const AgentRegistrationModal: React.FC<AgentRegistrationModalProps> = ({
  isOpen,
  onClose,
  onSubmitApplication,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Bio & Credentials, 2: SOP & Agreement, 3: Success
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [agencyOrBrokerage, setAgencyOrBrokerage] = useState("Independent Broker");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [experienceYears, setExperienceYears] = useState<number>(3);
  const [specialty, setSpecialty] = useState("Luxury Residential Waterfronts");
  const [locationsCovered, setLocationsCovered] = useState<string[]>(["Lagos", "Abuja"]);
  const [photoUrl, setPhotoUrl] = useState("");
  const [bio, setBio] = useState("");

  // Agreement Consent State
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToSOP, setAgreedToSOP] = useState(false);
  const [digitalSignature, setDigitalSignature] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleToggleLocation = (loc: string) => {
    if (loc === "All Locations") return;
    setLocationsCovered((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]
    );
  };

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) {
      setErrorMsg("Please fill in your name and contact details.");
      return;
    }
    setErrorMsg("");
    setStep(2);
  };

  const handleSubmitFinal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToTerms || !agreedToSOP) {
      setErrorMsg("You must accept both the Agent Agreement and SOP Code of Conduct.");
      return;
    }
    if (!digitalSignature.trim()) {
      setErrorMsg("Please provide your Full Legal Digital Signature.");
      return;
    }

    const newApp: AgentApplication = {
      id: `app-${Date.now()}`,
      fullName,
      email,
      phone,
      whatsapp: whatsapp || phone,
      agencyOrBrokerage: agencyOrBrokerage || "Independent Broker",
      licenseNumber: licenseNumber.trim() || "Individual / Independent Agent",
      experienceYears,
      locationsCovered: locationsCovered.length > 0 ? locationsCovered : ["Lagos"],
      specialty,
      photoUrl: photoUrl || "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
      bio: bio || "Professional luxury estate agent focused on transparent client representation.",
      agreedToTerms,
      agreedToSOP,
      digitalSignature,
      submissionDate: new Date().toISOString().split("T")[0],
      status: "Pending",
      commissionSplitPct: 70,
    };

    onSubmitApplication(newApp);
    setStep(3);
  };

  const handleCloseReset = () => {
    setStep(1);
    setFullName("");
    setEmail("");
    setPhone("");
    setWhatsapp("");
    setLicenseNumber("");
    setDigitalSignature("");
    setAgreedToTerms(false);
    setAgreedToSOP(false);
    setErrorMsg("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 space-y-6 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                  Agent Onboarding
                </span>
                <span className="text-[10px] font-bold text-slate-400">Step {step} of 2</span>
              </div>
              <h3 className="text-xl font-black text-slate-900">
                {step === 1 && "Agent Registration & Credentials"}
                {step === 2 && "Agent Agreement & SOP Code of Conduct"}
                {step === 3 && "Application Submitted"}
              </h3>
            </div>
          </div>

          <button
            onClick={handleCloseReset}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold rounded-xl shrink-0">
            {errorMsg}
          </div>
        )}

        {/* STEP 1: Personal Credentials Form */}
        {step === 1 && (
          <form onSubmit={handleNextStep1} className="space-y-4 overflow-y-auto pr-1 flex-1">
            <p className="text-xs text-slate-500">
              Join Cityscape's real estate agent network. Open to all applicants—independent agents, referrals, or licensed brokers. No compulsory license required.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Full Legal Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chidi Okonkwo"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Google Email Address <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. agent.name@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Phone Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    placeholder="+234 803 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  placeholder="+234 803 000 0000"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-hidden focus:border-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Agency / Brokerage Firm
                </label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Independent or Firm Name"
                    value={agencyOrBrokerage}
                    onChange={(e) => setAgencyOrBrokerage(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Real Estate License / ID # <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <Award className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="e.g. RE-LAG-2026-904 (Optional for independent agents)"
                    value={licenseNumber}
                    onChange={(e) => setLicenseNumber(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Years of Experience
                </label>
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(Number(e.target.value))}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-hidden focus:border-blue-600"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Primary Specialty
                </label>
                <select
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-hidden focus:border-blue-600"
                >
                  <option value="Luxury Residential Waterfronts">Luxury Residential Waterfronts</option>
                  <option value="Diplomatic Housing & Penthouses">Diplomatic Housing & Penthouses</option>
                  <option value="Commercial Towers & Office Suites">Commercial Towers & Office Suites</option>
                  <option value="Land Banks & Development Plots">Land Banks & Development Plots</option>
                  <option value="Serviced Short Lets & Investments">Serviced Short Lets & Investments</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Primary Cities / Locations Covered
              </label>
              <div className="flex flex-wrap gap-1.5">
                {PROPERTY_LOCATIONS.filter((l) => l !== "All Locations").map((loc) => {
                  const isSelected = locationsCovered.includes(loc);
                  return (
                    <button
                      type="button"
                      key={loc}
                      onClick={() => handleToggleLocation(loc)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-blue-600 border-blue-600 text-white"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {loc}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Headshot Photo URL (Optional)
              </label>
              <div className="relative">
                <Camera className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-hidden focus:border-blue-600"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Professional Bio & Track Record
              </label>
              <textarea
                rows={3}
                placeholder="Briefly describe your client portfolio, recent notable sales, and professional background..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-hidden focus:border-blue-600"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>Proceed to SOP & Agreement</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: SOP & Agreement Verification */}
        {step === 2 && (
          <form onSubmit={handleSubmitFinal} className="space-y-4 overflow-y-auto pr-1 flex-1">
            <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl space-y-3 text-xs border border-slate-800">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2 font-black text-amber-400">
                  <BookOpen className="w-4 h-4 text-amber-400" />
                  <span>{CITYSCAPE_SOP_AGREEMENT.title}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-bold">{CITYSCAPE_SOP_AGREEMENT.version}</span>
              </div>

              <div className="max-h-56 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
                {CITYSCAPE_SOP_AGREEMENT.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-1">
                    <h5 className="font-bold text-amber-300">{sec.heading}</h5>
                    <p className="text-slate-300 leading-relaxed text-[11px]">{sec.content}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={agreedToSOP}
                  onChange={(e) => setAgreedToSOP(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-xs font-medium text-slate-800 leading-snug">
                  I agree to abide strictly by the <strong>Cityscape Standard Operating Procedures (SOP)</strong> and maintain mandatory anti-fraud and land title verification standards.
                </span>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-xs font-medium text-slate-800 leading-snug">
                  I accept the <strong>Independent Agent Brokerage Agreement</strong>, including the standard 70% Agent / 30% Agency commission split policy and escrow guidelines.
                </span>
              </label>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1 mt-2">
                  Digital Legal Signature (Type Full Legal Name) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <PenTool className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chidi Okonkwo"
                    value={digitalSignature}
                    onChange={(e) => setDigitalSignature(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-bold italic text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 font-bold text-xs text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Back to Details
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Submit Agent Application</span>
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: Application Confirmation & Email Acknowledgment */}
        {step === 3 && (
          <div className="text-center py-4 space-y-4 my-auto overflow-y-auto max-h-[70vh] pr-1">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-black text-[10px] rounded-full uppercase tracking-wider">
                Application Submitted & Acknowledged
              </span>
              <h4 className="text-2xl font-black text-slate-900 mt-2">
                Thank you, {fullName}!
              </h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto mt-1 leading-relaxed">
                Your Agent Application & Signed SOP Agreement have been submitted to Executive Admin (<span className="font-bold text-slate-900">zeerocodes@gmail.com</span>).
              </p>
            </div>

            {/* Simulated Email Acknowledgment Sent Box */}
            <div className="p-4 bg-slate-950 text-slate-200 rounded-2xl border border-slate-800 text-left space-y-3 max-w-lg mx-auto shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-black text-white">Automated Acknowledgment Email</span>
                </div>
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-[9px] rounded-md uppercase">
                  Sent to {email}
                </span>
              </div>

              <div className="space-y-1 text-[11px] text-slate-400 font-mono">
                <p><strong className="text-blue-300">From:</strong> Cityscape Recruitment Team &lt;recruitment@cityscape.com&gt;</p>
                <p><strong className="text-blue-300">Subject:</strong> [ACKNOWLEDGED] Partner Agent Application Received</p>
              </div>

              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-300 space-y-2 leading-relaxed font-sans">
                <p>Dear <strong>{fullName}</strong>,</p>
                <p>
                  We have received your application for the Cityscape Partner Agent Program along with your signed SOP code of conduct agreement (Signed: <em>"{digitalSignature}"</em>).
                </p>
                <p>
                  Your registration is currently being verified by Executive Admin (<strong>zeerocodes@gmail.com</strong>). Standard review time is within 24 hours. Only verified agents approved by the admin gain access to active client escrow deals and transaction logging in the Agent Dashboard.
                </p>
                <p className="text-[10px] text-slate-500 italic">
                  Ref ID: CS-AG-2026 • Status: Pending Admin Review
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleCloseReset}
                className="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-2xl transition-all shadow-md cursor-pointer"
              >
                Go to My Agent Portal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
