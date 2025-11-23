# ScholarSync - Research Discovery Platform

A modern React application for discovering and analyzing academic research papers from Google Scholar. Features real-time search, citation metrics, researcher profiles, and AI-powered research frontier analysis.

## Features

- 🔍 Real-time Google Scholar search via SerpAPI
- 📊 Citation metrics and paper analytics
- 👥 Top researcher identification
- 🤖 AI-powered research frontier suggestions (via Gemini API)
- 💾 Save papers to personal library
- 🎨 Modern, responsive UI with Tailwind CSS

## Setup

1. Install dependencies:
```bash
npm install
```

2. **Create a `.env` file** (REQUIRED for API keys):
```bash
cp .env.example .env
```

Edit `.env` and add your API keys:
- `VITE_SERP_API_KEY` - **REQUIRED** - For Google Scholar search via SerpAPI
- `VITE_GEMINI_API_KEY` - Optional - For AI insights (Gemini API)

**⚠️ SECURITY NOTE:** 
- The `.env` file is already in `.gitignore` and will NOT be committed to version control
- Never commit API keys to the repository
- Keep your `.env` file local and secure

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/        # React components
│   ├── Navbar.jsx
│   ├── SearchHero.jsx
│   ├── PaperCard.jsx
│   ├── ResearcherCard.jsx
│   ├── FrontierCard.jsx
│   ├── FilterCheckbox.jsx
│   └── Toast.jsx
├── utils/            # Utility functions
│   ├── extractors.js
│   └── aiInsights.js
├── config.js         # Configuration constants
├── App.jsx           # Main application component
├── main.jsx          # Application entry point
└── index.css         # Global styles with Tailwind
```

## Technologies

- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)
- SerpAPI (Google Scholar search)
- Google Gemini API (AI insights)

## Security

**Important:** API keys are stored in the `.env` file which is:
- ✅ Listed in `.gitignore` (will NOT be committed to git)
- ✅ Local to your machine only
- ✅ Required for the application to function

**Before committing to git:**
1. Verify `.env` is in `.gitignore` ✅ (already configured)
2. Never commit `.env` files
3. Use `.env.example` as a template (without real keys)

## License

MIT

