
import { useState } from "react";
 
function Login({ next }) {
  const [name, setName] = useState("");
  const [focused, setFocused] = useState(false);
 
  const handleStart = () => {
    if (!name.trim()) return;
    localStorage.setItem("userName", name.trim());
    next();
  };
 
  const handleKey = (e) => {
    if (e.key === "Enter") handleStart();
  };
 
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "var(--paper)" }}>
 
      {/* Background geometric accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, var(--gold-light) 0%, transparent 70%)" }} />
        <div className="absolute -bottom-48 -left-24 w-80 h-80 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #c8d8c4 0%, transparent 70%)" }} />
        {/* Grid lines */}
        <div className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
            backgroundSize: "64px 64px"
          }} />
      </div>
 
      <div className="relative z-10 w-full max-w-sm px-6">
 
        {/* Logo mark */}
        <div className="flex justify-center mb-10 animate-fade-up" style={{ animationDelay: "0s" }}>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center animate-float"
            style={{
              background: "linear-gradient(135deg, var(--ink) 0%, var(--slate) 100%)",
              boxShadow: "0 8px 32px rgba(10,10,15,0.2)"
            }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M14 3L25 9V19L14 25L3 19V9L14 3Z" stroke="#c9a84c" strokeWidth="1.5" fill="none"/>
              <path d="M14 8L20 11.5V18.5L14 22L8 18.5V11.5L14 8Z" fill="#c9a84c" opacity="0.3"/>
              <circle cx="14" cy="14" r="2.5" fill="#c9a84c"/>
            </svg>
          </div>
        </div>
 
        {/* Headline */}
        <div className="text-center mb-8 stagger">
          <p className="text-xs tracking-[0.2em] uppercase font-medium mb-3 animate-fade-up"
            style={{ color: "var(--muted)", animationDelay: "0.05s" }}>
            AI Career Guide
          </p>
          <h1 className="font-display font-bold text-4xl leading-tight animate-fade-up"
            style={{ fontFamily: "'Syne', sans-serif", color: "var(--ink)", animationDelay: "0.15s" }}>
            Discover your<br />
            <span className="text-shimmer">ideal career</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed animate-fade-up"
            style={{ color: "var(--muted)", animationDelay: "0.25s" }}>
            Powered by AI — get personalized career recommendations in seconds
          </p>
        </div>
 
        {/* Input card */}
        <div className="card-elevated p-6 animate-fade-up" style={{ animationDelay: "0.35s" }}>
 
          <label className="block text-xs font-medium tracking-widest uppercase mb-2"
            style={{ color: "var(--muted)" }}>
            Your name
          </label>
 
          <div className="relative">
            <input
              type="text"
              placeholder="e.g. Arjun Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={handleKey}
              className="w-full px-4 py-3 text-sm outline-none transition-all duration-200 rounded-xl"
              style={{
                background: "var(--paper)",
                border: `1.5px solid ${focused ? "var(--gold)" : "var(--border)"}`,
                color: "var(--ink)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            />
            {name && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <div className="w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: "var(--gold)", color: "white" }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5L4.5 7.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            )}
          </div>
 
          <button
            onClick={handleStart}
            disabled={!name.trim()}
            className="w-full mt-4 py-3 rounded-xl text-sm font-medium tracking-wide transition-all duration-200"
            style={{
              background: name.trim()
                ? "linear-gradient(135deg, var(--ink) 0%, var(--slate) 100%)"
                : "var(--cream)",
              color: name.trim() ? "white" : "var(--muted)",
              cursor: name.trim() ? "pointer" : "not-allowed",
              fontFamily: "'DM Sans', sans-serif",
              boxShadow: name.trim() ? "0 4px 16px rgba(10,10,15,0.2)" : "none"
            }}
          >
            Begin your journey →
          </button>
        </div>
 
        {/* Footer note */}
        <p className="text-center text-xs mt-6 animate-fade-up"
          style={{ color: "var(--muted)", animationDelay: "0.45s" }}>
          No account needed · Free to use · AI-powered
        </p>
 
      </div>
    </div>
  );
}
 
export default Login;