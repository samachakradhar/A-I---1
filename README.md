# 🚀 QIS College AI Assistant Portal (QIS AI)

Full-stack AI portal for **QIS College of Engineering and Technology (QISCET Autonomous)** featuring a **FastAPI streaming backend**, a **static HTML/CSS/JS portal**, and an optional **React 18 + Vite frontend** — all with **Multilingual Telugu/Indic NLP**, **dark & light themes**, **live weather greetings**, **real-time tech/Wikipedia intelligence**, and **secure backend-proxied API key management**.

---

## 📁 Project Structure

```
Qisbot/
├── run_app.py                      # One-command launcher (checks port & starts FastAPI)
├── backend/
│   ├── main.py                     # FastAPI server, SSE streaming, Gemini/OpenRouter cascade
│   ├── live_intel.py               # Cached Hacker News, Google News RSS & Wikipedia helper
│   ├── requirements.txt            # Python dependencies
│   └── .env.example                # Backend environment template
├── frontend/
│   ├── portal.html                 # Main static portal served at http://localhost:8000/
│   ├── about.html                  # Institutional overview page served at /about.html
│   ├── css/styles.css              # Design system with full dark & light mode themes
│   ├── js/                         # Modular static portal scripts (env.js has NO secrets)
│   ├── index.html                  # React + Vite entry point
│   ├── package.json                # React + Vite scripts & dependencies
│   ├── vite.config.js              # Dev server with /api proxy to backend
│   ├── .env.example                # Non-secret frontend env template
│   └── src/                        # React 18 components, services, data & styles
└── .vscode/launch.json             # Run backend or open portal in Chrome
```

---

## ⚡ Quick Start (Recommended — Full Portal + Backend)

1. Install Python dependencies (Python 3.10+):
   ```bash
   pip install -r backend/requirements.txt
   ```
2. Configure your API key in `backend/.env` (copy from `backend/.env.example`):
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   # Optional: GEMINI_API_KEY=your_google_gemini_api_key_here
   DEFAULT_MODEL=nvidia/nemotron-3.5-lightning:free
   FALLBACK_MODELS=nvidia/nemotron-3.5-super-vl:free,nvidia/nemotron-3-ultra-550b-a55b:free,google/gemma-4-26b-a4b-it:free,google/gemma-4-31b-it:free
   PORT=8000
   ```
3. Launch the portal:
   ```bash
   python run_app.py
   ```
   (If port `8000` is occupied by another app, run `$env:PORT=8001; python run_app.py` in PowerShell.)
4. Open **http://localhost:8000** (API docs at **http://localhost:8000/docs**).

---

## ⚛️ Running the React + Vite Frontend (Optional)

In a separate terminal while the backend is running:
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:5173** — `/api/*` requests are proxied automatically to the FastAPI backend.

Build for production:
```bash
cd frontend
npm run build
```

---

## 🔐 Security Notes

- API keys live **only** in `backend/.env` (git-ignored) and server memory — never bundled into `frontend/js/env.js` or `VITE_*` variables.
- `/api/update-key` accepts changes only from loopback (`localhost` / `127.0.0.1`).
- CORS is restricted to local development origins by default (configure additional origins via `CORS_ORIGINS`).
- Markdown rendering protects code blocks from corruption and sanitizes URLs to block `javascript:` links.

---

## ✨ Key Features

- **Fast OpenRouter Free-Tier Cascade**: Verified live models with reasoning disabled on supported Nemotron endpoints (~1.3s response) and automatic vision routing (`nvidia/nemotron-3.5-super-vl:free`) when uploading images.
- **Google Gemini Support**: Drop in an `AIzaSy...` key for direct Gemini streaming (`streamGenerateContent?alt=sse`).
- **Multilingual Indic NLP**: Auto-detects Telugu script, Tenglish, Hindi, Tamil, Kannada, Malayalam, Bengali, Gujarati, and English.
- **Full Dark & Light Mode**: Complete theme support across both the static portal and React app.
- **Interactive Portal**: Course explorer, APHERMC-aligned fee calculator, and seamless placement recruiter marquee.
- **Safe File Attachments & Copyable Code Blocks**: Supports images, text, CSV, JSON, and source code files with protected syntax rendering and one-click copy.

---

## 📜 License
© 2026 QIS College of Engineering and Technology. Made by Chakri.
