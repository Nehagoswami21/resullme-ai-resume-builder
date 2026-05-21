# ⚡ ResuLLMe — AI Resume Builder

> Paste a job description. Get a tailored, ATS-optimized resume in seconds. Powered by Google Gemini + LaTeX.

![Python](https://img.shields.io/badge/Python-3.11-blue?logo=python) ![React](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![Gemini](https://img.shields.io/badge/Google-Gemini_API-4285F4?logo=google) ![LaTeX](https://img.shields.io/badge/LaTeX-PDF_Export-008080?logo=latex) ![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38bdf8?logo=tailwindcss)

---

## 💡 The Problem It Solves

Generic resumes get filtered out by ATS systems before a human ever reads them. ResuLLMe analyzes the job description, extracts key requirements, and uses Gemini AI to rewrite your experience in a way that matches — then formats it into a professional LaTeX PDF.

---

## ✨ Features

- 🤖 **AI Content Generation** — Gemini rewrites your experience to match the job description
- 📄 **LaTeX PDF Export** — Professional formatting, not a Word template
- 🎯 **ATS Optimization** — Keywords extracted and woven naturally into content
- 👁️ **Live Preview** — See the resume update in real time
- 🧩 **Jinja2 Templates** — Customizable LaTeX layout

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, Axios |
| Backend | Python, Flask, Jinja2 |
| AI | Google Gemini API (`gemini-pro`) |
| PDF Engine | LaTeX (`pdflatex`) + Jinja2 templating |

---

## 📁 Project Structure

```
resullme-ai-resume-builder/
├── backend/
│   ├── app.py              # Flask API server
│   ├── gemini.py           # Gemini API integration & prompt engineering
│   ├── latex_engine.py     # LaTeX compilation & PDF generation
│   ├── templates/
│   │   └── resume.tex.j2   # Jinja2 LaTeX template
│   └── requirements.txt
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── PersonalDetailsForm.jsx
│       │   ├── JobDescriptionForm.jsx
│       │   └── ResumePreview.jsx
│       ├── pages/
│       │   └── ResumeBuilder.jsx
│       └── services/api.js
└── start.bat
```

---

## ⚙️ Setup

### Prerequisites
- Python 3.8+, Node.js 16+
- LaTeX distribution: [MiKTeX](https://miktex.org/) (Windows) / `texlive-full` (Linux) / [MacTeX](https://tug.org/mactex/) (macOS)
- [Google Gemini API Key](https://makersuite.google.com/app/apikey) (free tier available)

### 1. Clone
```bash
git clone https://github.com/Nehagoswami21/resullme-ai-resume-builder.git
cd resullme-ai-resume-builder
```

### 2. Backend
```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

```bash
python app.py
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |

---

## 🚀 How It Works

```
1. User fills personal details + pastes job description
          ↓
2. Gemini API analyzes JD and rewrites experience bullets
          ↓
3. Jinja2 injects content into LaTeX template
          ↓
4. pdflatex compiles → PDF returned to browser
```

---

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Google Gemini API key |

---

## 📄 License

MIT
