import { useState, useEffect } from "react";
import { getCareerRoadmap } from "../ai/careerAI";
 
const PHASE_COLORS = [
  { bg: "var(--gold-pale)", border: "var(--gold-light)", dot: "var(--gold)" },
  { bg: "#f0f5ef", border: "#b8d4b4", dot: "#4a6741" },
  { bg: "#f0f4f8", border: "#c0cdd8", dot: "#3d4a5c" },
  { bg: "#fdf2f8", border: "#e8c4d8", dot: "#8b4a6b" },
];
 
function Roadmap({ careerData, restart }) {
  const name = localStorage.getItem("userName") || "there";
  const skill = localStorage.getItem("userSkill") || "";
 
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCareer, setSelectedCareer] = useState(0);
 
  const careers = careerData?.careers || [];
  const topCareer = careers[selectedCareer];
 
  useEffect(() => {
    if (!topCareer) return;
    fetchRoadmap();
  }, [selectedCareer]);
 
  const fetchRoadmap = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await getCareerRoadmap({
        careerTitle: topCareer.title,
        name,
        skill: topCareer.skills?.[0] || skill,
        experience: "beginner",
      });
      setRoadmap(result);
    } catch (err) {
      console.error(err);
      setError("Failed to load roadmap. Please try again.");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div className="min-h-screen py-12 px-4" style={{ background: "var(--paper)" }}>
 
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, var(--sage), transparent 70%)" }} />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, var(--gold-light), transparent 70%)" }} />
      </div>
 
      <div className="relative z-10 max-w-xl mx-auto">
 
        {/* Header */}
        <div className="text-center mb-8 stagger">
          <p className="text-xs tracking-widest uppercase font-medium mb-3 animate-fade-up"
            style={{ color: "var(--gold)" }}>
            Your Personalized Path
          </p>
          <h1 className="font-display font-bold text-4xl mb-3 animate-fade-up"
            style={{ fontFamily: "'Syne', sans-serif", color: "var(--ink)", animationDelay: "0.1s" }}>
            Career Roadmap 🚀
          </h1>
          <p className="text-sm animate-fade-up" style={{ color: "var(--muted)", animationDelay: "0.2s" }}>
            Step-by-step path crafted by AI for you, {name}
          </p>
        </div>
 
        {/* Career selector tabs */}
        {careers.length > 1 && (
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 animate-fade-up" style={{ animationDelay: "0.25s" }}>
            {careers.map((c, i) => (
              <button
                key={i}
                onClick={() => setSelectedCareer(i)}
                className="flex-shrink-0 px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200"
                style={{
                  background: selectedCareer === i ? "var(--ink)" : "white",
                  color: selectedCareer === i ? "white" : "var(--slate)",
                  border: `1.5px solid ${selectedCareer === i ? "var(--ink)" : "var(--border)"}`,
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {c.title}
              </button>
            ))}
          </div>
        )}
 
        {/* Selected career chip */}
        {topCareer && (
          <div className="flex items-center gap-2 mb-6 p-3 rounded-xl animate-fade-up"
            style={{
              background: "var(--gold-pale)",
              border: "1px solid var(--gold-light)",
              animationDelay: "0.3s"
            }}>
            <span className="text-lg">🎯</span>
            <div>
              <div className="text-xs" style={{ color: "var(--muted)" }}>Roadmap for</div>
              <div className="text-sm font-semibold" style={{ color: "var(--ink)", fontFamily: "'Syne', sans-serif" }}>
                {topCareer.title} · {topCareer.match}% match
              </div>
            </div>
          </div>
        )}
 
        {/* Loading */}
        {loading && (
          <div className="card-elevated p-10 text-center animate-fade-in">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
              style={{ background: "var(--ink)" }}>
              <svg className="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#c9a84c" strokeWidth="2" strokeDasharray="32" strokeDashoffset="8" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: "var(--ink)" }}>Building your roadmap</p>
            <p className="text-xs" style={{ color: "var(--muted)" }}>AI is crafting your path…</p>
            <div className="flex justify-center gap-2 mt-4">
              <div className="dot w-2 h-2 rounded-full" style={{ background: "var(--gold)" }} />
              <div className="dot w-2 h-2 rounded-full" style={{ background: "var(--gold)" }} />
              <div className="dot w-2 h-2 rounded-full" style={{ background: "var(--gold)" }} />
            </div>
          </div>
        )}
 
        {/* Error */}
        {error && !loading && (
          <div className="p-4 rounded-xl mb-4 text-sm"
            style={{ background: "#fef2f2", color: "#c0392b", border: "1px solid #fecaca" }}>
            {error}
            <button onClick={fetchRoadmap} className="ml-2 underline">Retry</button>
          </div>
        )}
 
        {/* Roadmap phases */}
        {!loading && roadmap?.phases && (
          <div className="relative stagger">
            {/* Vertical line */}
            <div className="absolute left-5 top-8 bottom-8 w-px"
              style={{ background: "linear-gradient(to bottom, var(--gold), transparent)" }} />
 
            <div className="space-y-4">
              {roadmap.phases.map((phase, i) => {
                const colors = PHASE_COLORS[i % PHASE_COLORS.length];
                return (
                  <div key={i} className="relative pl-14 animate-fade-up"
                    style={{ animationDelay: `${i * 0.1}s` }}>
 
                    {/* Phase dot */}
                    <div className="absolute left-3 top-4 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold z-10"
                      style={{ background: colors.dot, boxShadow: `0 0 0 4px var(--paper), 0 0 0 6px ${colors.dot}22` }}>
                      {phase.phase}
                    </div>
 
                    <div className="card-elevated p-5 transition-all duration-200 hover:shadow-md"
                      style={{ borderLeft: `3px solid ${colors.dot}` }}>
 
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xl">{phase.emoji}</span>
                            <h3 className="font-display font-semibold text-base"
                              style={{ fontFamily: "'Syne', sans-serif", color: "var(--ink)" }}>
                              {phase.title}
                            </h3>
                          </div>
                          <span className="text-xs mt-0.5 inline-block px-2 py-0.5 rounded-full"
                            style={{ background: colors.bg, color: "var(--slate)", border: `1px solid ${colors.border}` }}>
                            {phase.duration}
                          </span>
                        </div>
                      </div>
 
                      <ul className="space-y-1.5 mb-3">
                        {phase.tasks.map((task, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm"
                            style={{ color: "var(--slate)" }}>
                            <span className="mt-0.5 w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center"
                              style={{ background: colors.bg, border: `1px solid ${colors.border}` }}>
                              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                                <path d="M1.5 4L3.5 6L6.5 2" stroke={colors.dot} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </span>
                            {task}
                          </li>
                        ))}
                      </ul>
 
                      <div className="flex items-center gap-2 p-2.5 rounded-lg"
                        style={{ background: colors.bg, border: `1px solid ${colors.border}` }}>
                        <span>🏆</span>
                        <p className="text-xs font-medium" style={{ color: "var(--slate)" }}>
                          {phase.milestone}
                        </p>
                      </div>
 
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
 
        {/* Resources */}
        {!loading && roadmap?.resources && (
          <div className="mt-8 animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <h3 className="font-display font-semibold text-sm tracking-widest uppercase mb-4"
              style={{ fontFamily: "'Syne', sans-serif", color: "var(--muted)" }}>
              Recommended Resources
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {roadmap.resources.map((r, i) => (
                <a key={i}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card p-3.5 flex items-center justify-between transition-all duration-150 hover:shadow-sm group"
                  style={{ textDecoration: "none" }}>
                  <div>
                    <div className="text-sm font-medium" style={{ color: "var(--ink)", fontFamily: "'DM Sans', sans-serif" }}>
                      {r.name}
                    </div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>
                      {r.type}
                    </div>
                  </div>
                  <span className="text-sm transition-transform group-hover:translate-x-0.5"
                    style={{ color: "var(--gold)" }}>→</span>
                </a>
              ))}
            </div>
          </div>
        )}
 
        {/* AI tip */}
        {!loading && roadmap?.tip && (
          <div className="mt-6 p-4 rounded-2xl animate-fade-up" style={{ animationDelay: "0.6s", background: "var(--ink)" }}>
            <div className="text-xs tracking-widest uppercase mb-2" style={{ color: "var(--gold)" }}>
              Personal tip from AI ✦
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#e8e4da" }}>
              {roadmap.tip}
            </p>
          </div>
        )}
 
        {/* Footer buttons */}
        <div className="flex gap-3 mt-8 animate-fade-up" style={{ animationDelay: "0.65s" }}>
          <button
            onClick={restart}
            className="flex-1 py-3.5 rounded-xl text-sm font-medium transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, var(--ink) 0%, var(--slate) 100%)",
              color: "white",
              fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 4px 16px rgba(10,10,15,0.2)"
            }}
          >
            Start Over
          </button>
          <button
            onClick={() => window.print()}
            className="px-5 py-3.5 rounded-xl text-sm font-medium transition-all duration-200"
            style={{
              background: "white",
              color: "var(--slate)",
              border: "1.5px solid var(--border)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Save 🖨️
          </button>
        </div>
 
      </div>
    </div>
  );
}
 
export default Roadmap;