// careerAI.js

const  API_URL = "https://api.groq.com/openai/v1/chat/completions";
 
const getHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${import.meta.env.VITE_GROQ_KEY}`,
});
 
// ✅ 1. CAREER RECOMMENDATIONS
export const getAICareerRecommendations = async ({ name, interest, skill, subject, goal, experience }) => {
  try {
    // Debug: verify key is loading
    const key = import.meta.env.VITE_GROQ_KEY;
    if (!key) {
      throw new Error("VITE_GROQ_KEY is missing. Check your .env file.");
    }
 
    const prompt = `
You are an expert career advisor.
 
Return ONLY valid JSON (no explanation, no markdown, no code blocks):
 
{
  "summary": "",
  "careers": [
    {
      "title": "",
      "match": 90,
      "tag": "Best Match",
      "description": "",
      "skills": ["", "", ""],
      "salary": "",
      "growth": "High"
    }
  ],
  "insight": "",
  "action": ""
}
 
User:
Name: ${name}
Interest: ${interest}
Skill: ${skill}
Subject: ${subject}
Goal: ${goal}
Experience: ${experience}
 
Rules:
- Give exactly 3 careers
- tag must be one of: "Best Match", "Strong Fit", "Worth Exploring"
- growth must be one of: "Very High", "High", "Moderate"
- match must be a number between 60 and 99
- Return ONLY the JSON object, nothing else
`;
 
    const res = await fetch(API_URL, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({
       model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 1500,
      }),
    });
 
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Groq API error ${res.status}: ${errText}`);
    }
 
    const data = await res.json();
    let text = data.choices?.[0]?.message?.content || "";
 
    // Clean up response — strip markdown code blocks if present
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();
 
    // Extract JSON object if there's extra text around it
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No valid JSON found in response");
    }
 
    return JSON.parse(jsonMatch[0]);
 
  } catch (err) {
    console.error("getAICareerRecommendations error:", err.message);
    throw err; // re-throw so Form.jsx can show the error to the user
  }
};
 
 
// ✅ 2. CAREER ROADMAP
export const getCareerRoadmap = async ({ careerTitle, name, skill, experience }) => {
  try {
    const key = import.meta.env.VITE_GROQ_KEY;
    if (!key) {
      throw new Error("VITE_GROQ_KEY is missing. Check your .env file.");
    }
 
    const prompt = `
Create a career roadmap for becoming a ${careerTitle}.
 
Return ONLY valid JSON (no explanation, no markdown, no code blocks):
 
{
  "phases": [
    {
      "phase": 1,
      "title": "",
      "duration": "",
      "emoji": "🚀",
      "tasks": ["", "", ""],
      "milestone": ""
    }
  ],
  "resources": [
    {
      "name": "",
      "type": "Course",
      "url": "https://example.com"
    }
  ],
  "tip": ""
}
 
User:
Name: ${name}
Current Skill: ${skill}
Experience Level: ${experience}
Target Career: ${careerTitle}
 
Rules:
- Give exactly 4 phases
- Each phase must have exactly 3 tasks
- Give exactly 4 resources with real URLs (Coursera, Udemy, YouTube, freeCodeCamp, etc.)
- Return ONLY the JSON object, nothing else
`;
 
    const res = await fetch(API_URL, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({
       model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });
 
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Groq API error ${res.status}: ${errText}`);
    }
 
    const data = await res.json();
    let text = data.choices?.[0]?.message?.content || "";
 
    // Clean up response
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();
 
    // Extract JSON object
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No valid JSON found in response");
    }
 
    return JSON.parse(jsonMatch[0]);
 
  } catch (err) {
    console.error("getCareerRoadmap error:", err.message);
    throw err; // re-throw so Roadmap.jsx can show the error
  }
};