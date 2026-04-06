# AI Career Guide 🚀
 
An AI-powered career recommendation app built with React + Vite + Tailwind CSS.
 
## Features
- 🤖 **Real AI recommendations** via Anthropic Claude API
- 🎯 **Personalized career matches** with match scores, salary, growth outlook
- 🗺️ **AI-generated roadmaps** with phase-by-phase guidance
- 📊 **Visual analytics** with bar charts
- ✨ **Elegant UI** with smooth animations
 
## Setup
 
### 1. Install dependencies
```bash
npm install
```
 
### 2. Configure your Anthropic API key
 
The app calls the Anthropic API directly from the browser (frontend only, no backend).
 
Open `src/ai/careerAI.js` and the fetch calls already point to `https://api.anthropic.com/v1/messages`.
 
You need to add the `x-api-key` header. Replace the headers in both fetch calls:
 
```js
headers: {
  "Content-Type": "application/json",
  "x-api-key": "YOUR_ANTHROPIC_API_KEY_HERE",
  "anthropic-version": "2023-06-01",
  "anthropic-dangerous-direct-browser-access": "true",
},
```
 
> ⚠️ For production, use a backend proxy to keep your API key secret.
 
### 3. Run the app
```bash
npm run dev
```
 
## Project Structure
```
src/
  ai/
    careerAI.js        ← Anthropic API calls
  pages/
    Login.jsx          ← Name entry screen
    Form.jsx           ← Multi-step interest form
    Result.jsx         ← AI career matches + chart
    Roadmap.jsx        ← AI-generated step-by-step roadmap
  App.jsx              ← Screen router
  index.css            ← Global styles + animations
  main.jsx             ← Entry point
```