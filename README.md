# 🚀 QIS Bot Portal — React + Vite AI Portal

A modern, high-performance web application and AI assistant portal for **QIS College of Engineering and Technology (QISCET)** built with **React 18**, **Vite**, and **OpenRouter AI Streaming API** with advanced **Multilingual Telugu NLP** capabilities.

---

## 📁 Project Structure

```
Qisbot/
├── index.html                  # Vite HTML entry point
├── package.json                # Project dependencies and scripts
├── vite.config.js              # Vite configuration
├── README.md                   # Documentation
└── src/
    ├── main.jsx                # Application root mounting script
    ├── App.jsx                 # Master application layout
    ├── styles/
    │   └── index.css           # Design system tokens, glassmorphism UI & keyframe animations
    ├── data/
    │   ├── collegeKnowledgeBase.js  # QIS College Knowledge Base context & prompt system
    │   ├── courseData.js            # Degree categories & course listings
    │   └── placementsData.js        # Placement statistics & recruiter partner list
    ├── services/
    │   ├── aiService.js        # OpenRouter AI streaming client with 20-message context loop
    │   └── nlpEngine.js        # Telugu Script & Tenglish intent analyzer
    └── components/
        ├── Header.jsx          # Navigation header with scroll state detector
        ├── Hero.jsx            # Hero section with slideshow background & stat capsules
        ├── CampusGallery.jsx   # Campus life image grid with hover zoom overlays
        ├── Footer.jsx          # Contact details, location, and copyright
        ├── InteractivePortal/
        │   ├── InteractivePortal.jsx  # Main container tabs
        │   ├── CourseBrowser.jsx      # Degree explorer with instant query triggers
        │   ├── FeePlanner.jsx         # Dynamic fee breakdown calculator & progress meter
        │   └── PlacementsDashboard.jsx# Recruiter metrics & infinite marquee scroller
        └── Chatbot/
            ├── ChatbotWidget.jsx      # Master chatbot panel & floating trigger button
            ├── ChatHeader.jsx         # Header with language picker & modal controls
            ├── ChatMessages.jsx       # Scrollable message list manager
            ├── ChatMessageItem.jsx    # Message bubble renderer with interactive follow-up chips
            ├── ChatChips.jsx          # Suggested query chips bar
            ├── ChatInput.jsx          # Text input form
            ├── LanguageModal.jsx      # Output language selection modal
            └── SettingsModal.jsx      # OpenRouter API Key configuration modal
```

---

## 🛠️ Features

- **Multilingual Telugu NLP AI Engine**: Supports queries in native **Telugu Script (తెలుగు)**, **Tenglish** (Romanized Telugu), **Hindi**, **Tamil**, **Kannada**, **Spanish**, and **English**.
- **Conversational Looping Memory**: Retains up to 20 messages of context history to answer follow-up queries seamlessly until the goal is completed.
- **Interactive Action Chips**: Generates clickable follow-up question chips (`💡`) inside bot responses for single-tap navigation.
- **Dynamic Fee Planner**: Real-time tuition, hostel, and deposit calculator with visual progress meter.
- **Interactive Course Browser**: Browse B.Tech, M.Tech, MBA, MCA, and BCA programs and click any branch tag to chat directly with QIS Bot.
- **Placement Marquee**: Infinite smooth scrolling recruiter partner scroller showing 824+ offers and 10 LPA highest package.
- **Glassmorphism UI Design System**: Dark theme styled with custom CSS properties, smooth animations, and Google Fonts (`Outfit` & `Plus Jakarta Sans`).

---

## 💻 Local Development Setup

1. Make sure **Node.js** (v18+) is installed on your computer.
2. Open terminal in the project directory (`c:\Users\samal\OneDrive\Desktop\python\Qisbot`).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start local development server:
   ```bash
   npm run dev
   ```
5. Open the local server URL displayed in terminal (usually `http://localhost:5173`).

---

## 🚀 Building & Deployment

### Build for Production
```bash
npm run build
```
This generates optimized production files in the `dist/` directory.

### Deploy to Vercel
1. Install Vercel CLI or connect your GitHub repository to [Vercel](https://vercel.com).
2. Set root directory to `./`.
3. Build command: `npm run build`
4. Output directory: `dist`

### Deploy to Netlify
1. Connect your repository to [Netlify](https://netlify.com).
2. Build command: `npm run build`
3. Publish directory: `dist`

---

## 📜 License
&copy; 2026 QIS College of Engineering and Technology. All rights reserved.
Created by Chakri.
