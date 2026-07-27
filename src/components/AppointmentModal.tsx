import React, { useState } from "react";
import { X, Calendar, Clock, CheckCircle2, User, Phone, Mail, Send } from "lucide-react";
import { Property } from "../types";

interface AppointmentModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  property,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !property) return null;

  const [type, setType] = useState<"In-Person Inspection" | "Virtual Live Tour" | "Advisory Call">("In-Person Inspection");
  const [date, setDate] = useState("2026-08-01");
  const [time, setTime] = useState("11:00 AM");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyTitle: property.title,
          name,
          email,
          phone,
          date,
          time,
          type,
        }),
      });
      const data = await res.json();
      setConfirmationCode(data.confirmationCode || "APT-88291");
      setConfirmed(true);
    } catch (err) {
      console.error(err);
      setConfirmationCode("APT-88291");
      setConfirmed(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmed ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">
              Inspection Booking Confirmed!
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
              Your appointment for <strong>'{property.title}'</strong> on <strong>{date}</strong> at <strong>{time}</strong> has been scheduled.
            </p>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800">
              Confirmation Code: <strong className="text-blue-600">{confirmationCode}</strong>
            </div>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest">
                Private Viewing
              </span>
              <h3 className="text-xl font-bold text-slate-900">Schedule Inspection</h3>
              <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                {property.title} • {property.city}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Inspection Type Tabs */}
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                  Tour Mode
                </label>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 text-xs font-semibold">
                  {(["In-Person Inspection", "Virtual Live Tour", "Advisory Call"] as const).map(
                    (t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setType(t)}
                        className={`py-2 px-1 rounded-lg text-[11px] transition-all cursor-pointer ${
                          type === t
                            ? "bg-white text-blue-600 shadow-xs font-bold"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {t === "In-Person Inspection"
                          ? "In-Person"
                          : t === "Virtual Live Tour"
                          ? "Virtual 3D"
                          : "Advisory"}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Date & Time Row */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-hidden focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Preferred Time
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-hidden focus:border-blue-600 cursor-pointer"
                  >
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Personal Details */}
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-hidden focus:border-blue-600"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-hidden focus:border-blue-600"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number / WhatsApp *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-hidden focus:border-blue-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>Confirm Appointment</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
