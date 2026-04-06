import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from "recharts";
 
const GROWTH_COLOR = { "Very High": "#4a6741", "High": "#c9a84c", "Moderate": "#8a8478" };
const TAG_STYLES = {
  "Best Match":    { bg: "var(--gold-pale)", color: "#8a6520", border: "var(--gold-light)" },
  "Strong Fit":    { bg: "#f0f5ef", color: "#3d5c38", border: "#b8d4b4" },
  "Worth Exploring": { bg: "#f0f4f8", color: "#3d4a5c", border: "#c0cdd8" },
};
 
function MatchBar({ match, delay = 0 }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(match), delay);
    return () => clearTimeout(t);
  }, [match, delay]);
  return (
    <div className="progress-bar">
      <div
        className="progress-fill"
        style={{ "--target-width": `${match}%`, width: `${width}%`, transition: "width 1s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
      />
    </div>
  );
}
 
const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="px-3 py-2 rounded-lg text-xs"
        style={{ background: "var(--ink)", color: "white", fontFamily: "'DM Sans', sans-serif" }}>
        <strong>{payload[0].payload.name}</strong>: {payload[0].value}%
      </div>
    );
  }
  return null;
};
 
function Result({ next, careerData, restart }) {
  const name = localStorage.getItem("userName") || "there";
 
  if (!careerData || !careerData.careers) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--paper)" }}>
        <div className="text-center">
          <p style={{ color: "var(--muted)" }}>No results found.</p>
          <button onClick={restart} className="mt-4 text-sm underline" style={{ color: "var(--gold)" }}>Start over</button>
        </div>
      </div>
    );
  }
 
  const { summary, careers, insight, action } = careerData;
  const chartData = careers.map(c => ({ name: c.title.split(" ").slice(0, 2).join(" "), match: c.match }));
 
  return (
    <div className="min-h-screen py-12 px-4" style={{ background: "var(--paper)" }}>
 
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, var(--gold-light), transparent 70%)" }} />
        <div className="absolute -bottom-40 -left-20 w-80 h-80 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, var(--sage), transparent 70%)" }} />
      </div>
 
      <div className="relative z-10 max-w-xl mx-auto">
 
        {/* Header */}
        <div className="text-center mb-10 stagger">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 animate-fade-up"
            style={{ background: "var(--gold-pale)", border: "1px solid var(--gold-light)" }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--gold)" }} />
            <span className="text-xs font-medium tracking-wide" style={{ color: "#8a6520" }}>AI Analysis Complete</span>
          </div>
          <h1 className="font-display font-bold text-4xl mb-3 animate-fade-up"
            style={{ fontFamily: "'Syne', sans-serif", color: "var(--ink)" }}>
            Your matches, <span className="text-shimmer">{name}</span>
          </h1>
          <p className="text-sm leading-relaxed animate-fade-up"
            style={{ color: "var(--muted)", maxWidth: "360px", margin: "0 auto" }}>
            {summary}
          </p>
        </div>
 
        {/* Career Cards */}
        <div className="space-y-4 mb-8 stagger">
          {careers.map((career, i) => {
            const tagStyle = TAG_STYLES[career.tag] || TAG_STYLES["Worth Exploring"];
            return (
              <div key={i}
                className="card-elevated p-5 animate-fade-up"
                style={{ animationDelay: `${i * 0.1}s` }}>
 
                {/* Card top row */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display font-semibold text-lg"
                        style={{ fontFamily: "'Syne', sans-serif", color: "var(--ink)" }}>
                        {career.title}
                      </h3>
                    </div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium"
                      style={{ background: tagStyle.bg, color: tagStyle.color, border: `1px solid ${tagStyle.border}` }}>
                      {career.tag}
                    </span>
                  </div>
                  <div className="text-right ml-4">
                    <div className="font-display font-bold text-2xl text-shimmer"
                      style={{ fontFamily: "'Syne', sans-serif" }}>
                      {career.match}%
                    </div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>match</div>
                  </div>
                </div>
 
                {/* Progress */}
                <MatchBar match={career.match} delay={300 + i * 150} />
 
                {/* Description */}
                <p className="text-sm mt-3 mb-3 leading-relaxed" style={{ color: "var(--muted)" }}>
                  {career.description}
                </p>
 
                {/* Meta row */}
                <div className="flex flex-wrap gap-3 mt-2">
                  <div className="flex items-center gap-1.5 text-xs"
                    style={{ color: "var(--slate)" }}>
                    <span>💰</span>
                    <span>{career.salary}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium"
                    style={{ color: GROWTH_COLOR[career.growth] || "var(--muted)" }}>
                    <span>📈</span>
                    <span>{career.growth} Growth</span>
                  </div>
                </div>
 
                {/* Skills */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {career.skills.map((s, j) => (
                    <span key={j} className="px-2 py-0.5 rounded-md text-xs"
                      style={{ background: "var(--cream)", color: "var(--slate)" }}>
                      {s}
                    </span>
                  ))}
                </div>
 
              </div>
            );
          })}
        </div>
 
        {/* Chart */}
        <div className="card-elevated p-5 mb-6 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <h3 className="font-display font-semibold mb-4 text-sm tracking-wide uppercase"
            style={{ fontFamily: "'Syne', sans-serif", color: "var(--muted)" }}>
            Match Analysis
          </h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={chartData} barSize={32}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}
                axisLine={false} tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fontSize: 10, fill: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}
                axisLine={false} tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--cream)" }} />
              <Bar dataKey="match" radius={[6, 6, 0, 0]}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={i === 0 ? "#c9a84c" : i === 1 ? "#4a6741" : "#8a8478"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
 
        {/* Insight + Action */}
        <div className="grid grid-cols-1 gap-4 mb-8 stagger animate-fade-up" style={{ animationDelay: "0.45s" }}>
          <div className="p-4 rounded-2xl" style={{ background: "var(--ink)", color: "white" }}>
            <div className="text-xs tracking-widest uppercase mb-2" style={{ color: "var(--gold)" }}>
              AI Insight ✦
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#e8e4da" }}>
              {insight}
            </p>
          </div>
          <div className="p-4 rounded-2xl" style={{ background: "var(--gold-pale)", border: "1px solid var(--gold-light)" }}>
            <div className="text-xs tracking-widest uppercase mb-2" style={{ color: "var(--gold)" }}>
              Action Step 🎯
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#5a4010" }}>
              {action}
            </p>
          </div>
        </div>
 
        {/* CTA Buttons */}
        <div className="flex gap-3">
          <button
            onClick={next}
            className="flex-1 py-3.5 rounded-xl text-sm font-medium transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, var(--ink) 0%, var(--slate) 100%)",
              color: "white",
              fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 4px 16px rgba(10,10,15,0.2)"
            }}
          >
            View Roadmap 🚀
          </button>
          <button
            onClick={restart}
            className="px-5 py-3.5 rounded-xl text-sm font-medium transition-all duration-200"
            style={{
              background: "white",
              color: "var(--slate)",
              border: "1.5px solid var(--border)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Restart
          </button>
        </div>
 
      </div>
    </div>
  );
}
 
export default Result;