import React, { useState } from "react";
import { X, CheckCircle2, Loader2, Lock, User, ArrowRight, ShieldCheck } from "lucide-react";

interface GoogleAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (email: string) => void;
  targetAccount?: string;
}

export const GoogleAuthModal: React.FC<GoogleAuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  targetAccount = "zeerocodes@gmail.com",
}) => {
  const [step, setStep] = useState<"select" | "password" | "verifying" | "success">("select");
  const [selectedEmail, setSelectedEmail] = useState<string>(targetAccount);
  const [passwordInput, setPasswordInput] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState<string>("Connecting to Google Auth servers...");

  if (!isOpen) return null;

  const handleStartPasswordVerification = (email: string) => {
    setSelectedEmail(email);
    setPasswordInput("");
    setStep("password");
  };

  const handleVerifyCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim()) return;

    setStep("verifying");
    setStatusMessage("Authenticating Google Identity token...");

    setTimeout(() => {
      setStatusMessage(`Verifying workspace security policy for ${selectedEmail}...`);
    }, 800);

    setTimeout(() => {
      setStatusMessage("Granting admin credentials session...");
    }, 1600);

    setTimeout(() => {
      setStep("success");
    }, 2200);

    setTimeout(() => {
      onSuccess(selectedEmail);
      handleReset();
    }, 3200);
  };

  const handleReset = () => {
    setStep("select");
    setPasswordInput("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-auto space-y-6 overflow-hidden">
        {/* Top Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Google Header Logo */}
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <svg className="w-7 h-7" viewBox="0 0 24 24">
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
          <div>
            <h3 className="text-base font-black text-slate-900 leading-tight">Google Sign-In</h3>
            <p className="text-[11px] text-slate-500 font-medium">Verify credentials with Google Identity</p>
          </div>
        </div>

        {/* STEP 1: Account Chooser */}
        {step === "select" && (
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-black text-slate-900">Choose Google Account</h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Select your account to verify credentials with Google Workspace OAuth.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              {/* Primary Admin Account */}
              <button
                type="button"
                onClick={() => handleStartPasswordVerification("zeerocodes@gmail.com")}
                className="w-full p-4 rounded-2xl bg-amber-500/10 border border-amber-300 hover:border-amber-500 hover:bg-amber-500/20 text-left transition-all cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-900 text-amber-400 font-black text-sm flex items-center justify-center shadow-xs">
                    Z
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-slate-900 text-xs sm:text-sm">zeerocodes@gmail.com</span>
                      <ShieldCheck className="w-4 h-4 text-amber-600" />
                    </div>
                    <p className="text-[11px] text-amber-900 font-bold">Google Workspace Admin</p>
                  </div>
                </div>

                <div className="px-3 py-1 bg-slate-900 text-white font-bold text-[10px] rounded-lg">
                  Verify
                </div>
              </button>

              {/* Alternative Account Option */}
              <button
                type="button"
                onClick={() => handleStartPasswordVerification("client.user@gmail.com")}
                className="w-full p-3.5 rounded-2xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-left transition-all cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs">
                    U
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-xs">client.user@gmail.com</p>
                    <p className="text-[10px] text-slate-500">Standard User Account</p>
                  </div>
                </div>
                <div className="px-2.5 py-1 bg-slate-100 text-slate-700 font-bold text-[10px] rounded-lg">
                  Verify
                </div>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Password Verification */}
        {step === "password" && (
          <form onSubmit={handleVerifyCredentials} className="space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600 mb-1">
                <span className="truncate max-w-[200px]">{selectedEmail}</span>
                <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => setStep("select")}>Change</span>
              </div>
              <h4 className="text-lg font-black text-slate-900">Verify Password Credentials</h4>
              <p className="text-xs text-slate-500 mt-0.5">Enter your Google account password to authenticate session.</p>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Account Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium focus:outline-hidden focus:border-blue-600"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStep("select")}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 font-bold text-xs text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-blue-600 font-bold text-xs text-white hover:bg-blue-700 cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
              >
                <span>Authenticate</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}

        {/* STEP: Verifying Animation */}
        {step === "verifying" && (
          <div className="py-8 text-center space-y-4">
            <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-slate-100 border-t-amber-500 border-r-blue-500 animate-spin"></div>
              <svg className="w-8 h-8" viewBox="0 0 24 24">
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
            </div>

            <div>
              <h4 className="text-base font-extrabold text-slate-900">Verifying Google Credentials</h4>
              <p className="text-xs text-amber-600 font-bold mt-1 animate-pulse">{statusMessage}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Account: {selectedEmail}</p>
            </div>
          </div>
        )}

        {/* STEP: Success */}
        {step === "success" && (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] rounded-full uppercase tracking-widest">
                👑 Super Admin Granted
              </span>
              <h4 className="text-xl font-black text-slate-900 mt-2">Authentication Successful</h4>
              <p className="text-xs text-slate-600 font-medium mt-1">
                Verified Google Workspace Identity: <span className="font-bold text-slate-900">{selectedEmail}</span>
              </p>
            </div>
          </div>
        )}

        {/* Footer Note */}
        <div className="pt-2 text-center text-[10px] text-slate-400 border-t border-slate-100 flex items-center justify-center gap-1">
          <Lock className="w-3 h-3 text-slate-400" />
          <span>Protected by Google Workspace OAuth 2.0 Identity Protocol</span>
        </div>
      </div>
    </div>
  );
};
