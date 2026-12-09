import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { apiUrl } from "../../config/api";

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, authModalMode, login } = useAuth();
  const [mode, setMode] = useState<"login" | "register">(authModalMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [title, setTitle] = useState("Mr.");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Sync mode when modal opens
  React.useEffect(() => {
    setMode(authModalMode);
    setError(null);
  }, [authModalMode, isAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        mode === "login"
          ? { email, password }
          : { name, email, password, phone, title };

      const res = await fetch(apiUrl(endpoint), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Authentication failed");
      }

      login(data.token, data.user);
      closeAuthModal();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Authentication error occurred";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setEmail("eleanor.vance@elara-sovereign.test");
    setPassword("Password123!");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
    >
      <div className="relative w-full max-w-md bg-[#14120E] text-white rounded-[3px] border border-[#C4A47C]/40 shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="p-6 sm:p-7 border-b border-white/10 flex items-start justify-between bg-black/40">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#C4A47C]" />
              <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#C4A47C] font-semibold">
                ELARA TRAVELER ACCOUNT
              </span>
            </div>
            <h2 className="font-serif-editorial text-2xl font-normal text-white">
              {mode === "login" ? "Sign In" : "Create Account"}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close dialog"
            className="text-white/50 hover:text-white text-2xl font-light leading-none p-1 cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 border-b border-white/10 text-xs font-mono uppercase tracking-wider text-center">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
            }}
            className={`py-3 transition-colors cursor-pointer ${
              mode === "login"
                ? "bg-white/10 text-[#C4A47C] font-bold border-b-2 border-[#C4A47C]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError(null);
            }}
            className={`py-3 transition-colors cursor-pointer ${
              mode === "register"
                ? "bg-white/10 text-[#C4A47C] font-bold border-b-2 border-[#C4A47C]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
          {error && (
            <div className="p-3 bg-red-950/60 border border-red-500/40 text-red-200 text-xs rounded-[2px]">
              {error}
            </div>
          )}

          {mode === "register" && (
            <div className="grid grid-cols-4 gap-2">
              <div className="col-span-1">
                <label className="block text-[9px] uppercase font-mono tracking-widest text-[#C4A47C] mb-1">
                  Title
                </label>
                <select
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-[2px] px-2 py-2 text-xs text-white focus:border-[#C4A47C] focus:outline-none"
                >
                  <option value="Lord">Lord</option>
                  <option value="Lady">Lady</option>
                  <option value="Dr.">Dr.</option>
                  <option value="Sir">Sir</option>
                  <option value="Mr.">Mr.</option>
                  <option value="Ms.">Ms.</option>
                </select>
              </div>
              <div className="col-span-3">
                <label className="block text-[9px] uppercase font-mono tracking-widest text-[#C4A47C] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full bg-black/60 border border-white/15 rounded-[2px] px-3 py-2 text-xs text-white focus:border-[#C4A47C] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[9px] uppercase font-mono tracking-widest text-[#C4A47C] mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. name@example.com"
              className="w-full bg-black/60 border border-white/15 rounded-[2px] px-3 py-2 text-xs text-white focus:border-[#C4A47C] focus:outline-none"
            />
          </div>

          {mode === "register" && (
            <div>
              <label className="block text-[9px] uppercase font-mono tracking-widest text-[#C4A47C] mb-1">
                Mobile / WhatsApp
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+44 20 7946 0912"
                className="w-full bg-black/60 border border-white/15 rounded-[2px] px-3 py-2 text-xs text-white focus:border-[#C4A47C] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-[9px] uppercase font-mono tracking-widest text-[#C4A47C] mb-1">
              Password *
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-black/60 border border-white/15 rounded-[2px] px-3 py-2 text-xs text-white focus:border-[#C4A47C] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#C4A47C] hover:bg-[#D4B58D] text-[#14120E] text-xs uppercase tracking-[0.2em] font-bold rounded-[2px] transition-all cursor-pointer shadow-md disabled:opacity-50 mt-2"
          >
            {loading ? "Signing in..." : mode === "login" ? "Sign In →" : "Create Account →"}
          </button>

          {mode === "login" && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={handleDemoLogin}
                className="text-[10px] font-mono text-white/50 hover:text-[#C4A47C] underline uppercase tracking-wider cursor-pointer"
              >
                Use Demo Account
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
