// careerAI.js

const API_URL = "https://api.groq.com/openai/v1/chat/completions";

const HEADERS = {
  "Content-Type": "application/json",
  Authorization: console.log(`Bearer ${import.meta.env.VITE_GROQ_KEY}`),
};

// ✅ 1. CAREER RECOMMENDATIONS
export const getAICareerRecommendations = async ({ name, interest, skill, subject, goal, experience }) => {
  try {
    const prompt = `
You are an expert career advisor.

Return ONLY JSON (no explanation):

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

Give exactly 3 careers.
`;

    const res = await fetch(API_URL, {
      method: "POST",
      headers: HEADERS,
      body: JSON.stringify({
        model: "llama3-70b-8192",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await res.json();
    let text = data.choices?.[0]?.message?.content || "";

    // 🧠 Clean JSON
    text = text.replace(/```json|```/g, "").trim();

    return JSON.parse(text);

  } catch (err) {
    console.error(err);

    // fallback data (so UI won’t crash)
    return {
      summary: "Unable to fetch AI response right now.",
      careers: [],
      insight: "Try again later.",
      action: "Check API key or network.",
    };
  }
};


// ✅ 2. CAREER ROADMAP
export const getCareerRoadmap = async ({ careerTitle, name, skill, experience }) => {
  try {
    const prompt = `
Create a roadmap for becoming a ${careerTitle}.

Return ONLY JSON:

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
Skill: ${skill}
Experience: ${experience}

Give exactly 4 phases.
`;

    const res = await fetch(API_URL, {
      method: "POST",
      headers: HEADERS,
      body: JSON.stringify({
        model: "llama3-70b-8192",
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await res.json();
    let text = data.choices?.[0]?.message?.content || "";

    text = text.replace(/```json|```/g, "").trim();

    return JSON.parse(text);

  } catch (err) {
    console.error(err);

    return {
      phases: [],
      resources: [],
      tip: "Try again later.",
    };
  }
};