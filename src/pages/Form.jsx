import { useState } from "react";
import { getAICareerRecommendations } from "../ai/careerAI";
 
const INTERESTS = ["Technology", "Business", "Design & Arts", "Healthcare", "Education", "Finance", "Science", "Social Impact"];
const SKILLS = ["Coding & Development", "Data & Analysis", "Communication", "Leadership", "Creativity & Design", "Research", "Problem Solving", "Teaching"];
const GOALS = ["High Income", "Work-Life Balance", "Creative Freedom", "Make an Impact", "Fast Growth", "Remote Work", "Entrepreneurship"];
const EXPERIENCE = ["Student", "Just Starting", "1-2 Years", "3-5 Years", "5+ Years"];
 
function Tag({ label, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-3 py-2 rounded-xl text-sm transition-all duration-150 text-left"
      style={{
        border: `1.5px solid ${selected ? "var(--gold)" : "var(--border)"}`,
        background: selected ? "var(--gold-pale)" : "white",
        color: selected ? "#8a6520" : "var(--slate)",
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: selected ? "500" : "400",
        transform: selected ? "scale(1.02)" : "scale(1)",
      }}
    >
      {selected && <span className="mr-1">✓</span>}{label}
    </button>
  );
}
 
function StepIndicator({ current, total }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="transition-all duration-300 rounded-full"
          style={{
            width: i === current ? "24px" : "6px",
            height: "6px",
            background: i <= current ? "var(--gold)" : "var(--cream)"
          }}
        />
      ))}
    </div>
  );
}
 
function Form({ next, setCareerData }) {
  const name = localStorage.getItem("userName") || "there";
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
 
  const [formData, setFormData] = useState({
    interest: "",
    skill: "",
    subject: "",
    goal: "",
    experience: "",
  });
 
  const steps = [
    {
      title: "What excites you?",
      subtitle: "Pick the field that energizes you most",
      field: "interest",
      type: "tags",
      options: INTERESTS,
    },
    {
      title: "Your top skill",
      subtitle: "What do you do best right now?",
      field: "skill",
      type: "tags",
      options: SKILLS,
    },
    {
      title: "Favourite subject",
      subtitle: "What topic could you talk about for hours?",
      field: "subject",
      type: "text",
      placeholder: "e.g. Mathematics, History, Psychology...",
    },
    {
      title: "Your career goal",
      subtitle: "What matters most in your next role?",
      field: "goal",
      type: "tags",
      options: GOALS,
    },
    {
      title: "Experience level",
      subtitle: "Where are you on your journey?",
      field: "experience",
      type: "tags",
      options: EXPERIENCE,
    },
  ];
 
  const current = steps[step];
  const isLastStep = step === steps.length - 1;
  const canProceed = formData[current.field]?.trim().length > 0;
 
  const handleNext = async () => {
    if (!canProceed) return;
    if (!isLastStep) {
      setStep(s => s + 1);
      return;
    }
    localStorage.setItem("userSkill", formData.skill);
    // Final step — call AI
    setLoading(true);
    setError("");
    try {
      const result = await getAICareerRecommendations({ name, ...formData });
      setCareerData(result);
      next();
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please check your API key or try again.");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "var(--paper)" }}>
 
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 opacity-20 rounded-full"
          style={{ background: "radial-gradient(circle, var(--gold-light), transparent 70%)" }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 opacity-10 rounded-full"
          style={{ background: "radial-gradient(circle, var(--sage), transparent 70%)" }} />
      </div>
 
      {/* Loading overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: "rgba(245,243,238,0.95)", backdropFilter: "blur(8px)" }}>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
            style={{
              background: "var(--ink)",
              boxShadow: "0 8px 32px rgba(10,10,15,0.2)"
            }}>
            <svg className="animate-spin" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#c9a84c" strokeWidth="2" strokeDasharray="32" strokeDashoffset="8" strokeLinecap="round"/>
            </svg>
          </div>
          <h3 className="font-display text-xl font-semibold mb-2" style={{ fontFamily: "'Syne', sans-serif", color: "var(--ink)" }}>
            Analyzing your profile
          </h3>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            AI is crafting personalized recommendations…
          </p>
          <div className="flex gap-2 mt-4">
            <div className="dot w-2 h-2 rounded-full" style={{ background: "var(--gold)" }} />
            <div className="dot w-2 h-2 rounded-full" style={{ background: "var(--gold)" }} />
            <div className="dot w-2 h-2 rounded-full" style={{ background: "var(--gold)" }} />
          </div>
        </div>
      )}
 
      <div className="relative z-10 w-full max-w-md px-6 py-10">
 
        {/* Top nav */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => step > 0 && setStep(s => s - 1)}
            className="flex items-center gap-1 text-sm transition-opacity"
            style={{
              color: "var(--muted)",
              opacity: step > 0 ? 1 : 0,
              cursor: step > 0 ? "pointer" : "default",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            ← Back
          </button>
          <StepIndicator current={step} total={steps.length} />
          <span className="text-xs" style={{ color: "var(--muted)" }}>
            {step + 1} / {steps.length}
          </span>
        </div>
 
        {/* Greeting (only on first step) */}
        {step === 0 && (
          <p className="text-xs tracking-widest uppercase font-medium mb-4 animate-fade-up"
            style={{ color: "var(--gold)", fontFamily: "'DM Sans', sans-serif" }}>
            Hello, {name} 👋
          </p>
        )}
 
        {/* Question */}
        <div key={step} className="animate-fade-up">
          <h2 className="font-display font-bold text-3xl mb-1"
            style={{ fontFamily: "'Syne', sans-serif", color: "var(--ink)" }}>
            {current.title}
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
            {current.subtitle}
          </p>
 
          {/* Tags */}
          {current.type === "tags" && (
            <div className="flex flex-wrap gap-2">
              {current.options.map(option => (
                <Tag
                  key={option}
                  label={option}
                  selected={formData[current.field] === option}
                  onClick={() => setFormData(d => ({ ...d, [current.field]: option }))}
                />
              ))}
            </div>
          )}
 
          {/* Text input */}
          {current.type === "text" && (
            <input
              type="text"
              placeholder={current.placeholder}
              value={formData[current.field]}
              onChange={(e) => setFormData(d => ({ ...d, [current.field]: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
              style={{
                border: "1.5px solid var(--border)",
                background: "white",
                color: "var(--ink)",
                fontFamily: "'DM Sans', sans-serif",
              }}
              onFocus={e => e.target.style.borderColor = "var(--gold)"}
              onBlur={e => e.target.style.borderColor = "var(--border)"}
              autoFocus
            />
          )}
        </div>
 
        {/* Error */}
        {error && (
          <div className="mt-4 p-3 rounded-xl text-sm"
            style={{ background: "#fef2f2", color: "#c0392b", border: "1px solid #fecaca" }}>
            {error}
          </div>
        )}
 
        {/* CTA */}
        <button
          onClick={handleNext}
          disabled={!canProceed || loading}
          className="w-full mt-8 py-3.5 rounded-xl text-sm font-medium tracking-wide transition-all duration-200"
          style={{
            background: canProceed
              ? "linear-gradient(135deg, var(--ink) 0%, var(--slate) 100%)"
              : "var(--cream)",
            color: canProceed ? "white" : "var(--muted)",
            cursor: canProceed ? "pointer" : "not-allowed",
            fontFamily: "'DM Sans', sans-serif",
            boxShadow: canProceed ? "0 4px 16px rgba(10,10,15,0.2)" : "none",
          }}
        >
          {isLastStep ? "Analyze with AI ✨" : "Continue →"}
        </button>
 
      </div>
    </div>
  );
}
 
export default Form;