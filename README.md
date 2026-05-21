# ResuLLMe - AI Resume Builder

An AI-powered resume builder that creates ATS-optimized resumes using Google's Gemini API. The application takes job descriptions and personal details to generate tailored resumes with LaTeX formatting and PDF export capabilities.

## 🚀 Features

- **AI-Powered Content Generation**: Uses Google Gemini API to create ATS-optimized resume content
- **Modern UI**: Clean, responsive interface built with React and Tailwind CSS
- **LaTeX Integration**: Professional resume formatting with LaTeX templates
- **PDF Export**: Generate and download high-quality PDF resumes
- **Real-time Preview**: Live preview of generated resume content
- **ATS Optimization**: Content optimized for Applicant Tracking Systems

## 🛠️ Tech Stack

### Backend
- **Python** - Core backend language
- **Streamlit** - Web framework for rapid development
- **Google Gemini API** - AI content generation
- **LaTeX** - Professional document formatting
- **Jinja2** - Template engine

### Frontend
- **React.js** - Frontend framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls

## 📁 Project Structure

```
resullme-ai-resume-builder/
├── backend/
│   ├── app.py                 # Main Streamlit application
│   ├── gemini.py             # Gemini API integration
│   ├── latex_engine.py       # LaTeX PDF generation
│   ├── templates/
│   │   └── resume.tex.j2     # LaTeX resume template
│   ├── requirements.txt      # Python dependencies
│   └── .env                  # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   └── main.jsx         # Entry point
│   ├── package.json         # Node dependencies
│   └── vite.config.js       # Vite configuration
└── README.md
```

## 🔧 Prerequisites

### System Requirements
- **Python 3.8+**
- **Node.js 16+**
- **LaTeX Distribution** (for PDF generation)
  - Windows: MiKTeX or TeX Live
  - macOS: MacTeX
  - Linux: TeX Live

### API Requirements
- **Google Gemini API Key** - Get from [Google AI Studio](https://makersuite.google.com/app/apikey)

## 📦 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd resullme-ai-resume-builder
```

### 2. Backend Setup

#### Install Python Dependencies
```bash
cd backend
pip install -r requirements.txt
```

#### Configure Environment Variables
1. Copy `.env` file and add your Gemini API key:
```bash
# backend/.env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

#### Install LaTeX (Required for PDF generation)

**Windows:**
```bash
# Install MiKTeX from https://miktex.org/download
# Or install TeX Live from https://tug.org/texlive/
```

**macOS:**
```bash
# Install MacTeX
brew install --cask mactex
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install texlive-full
```

### 3. Frontend Setup

#### Install Node Dependencies
```bash
cd frontend
npm install
```

## 🚀 Running the Application

### Start Backend Server
```bash
cd backend
streamlit run app.py
```
The backend will be available at `http://localhost:8501`

### Start Frontend Development Server
```bash
cd frontend
npm run dev
```
The frontend will be available at `http://localhost:3000`

## 📖 Usage Guide

### 1. Fill Personal Details
- Enter your name, email, phone (required fields)
- Add location, LinkedIn profile (optional)
- Provide experience, education, skills, and projects information

### 2. Add Job Description
- Paste the complete job description in the text area
- Ensure it includes key requirements and responsibilities

### 3. Generate Resume
- Click "🚀 Generate Resume" button
- Wait for AI processing (usually 10-30 seconds)
- Review the generated content in the preview panel

### 4. Download PDF
- Click "📥 Download PDF" to generate and download the resume
- The PDF will be formatted using the LaTeX template

## 🔧 Configuration

### Backend Configuration
- **Port**: Streamlit runs on port 8501 by default
- **API Timeout**: Gemini API calls have a 30-second timeout
- **LaTeX Engine**: Uses pdflatex for PDF compilation

### Frontend Configuration
- **Port**: Vite dev server runs on port 3000
- **API Proxy**: Configured to proxy `/api` requests to backend
- **Build Output**: Static files generated in `dist/` folder

## 🎨 Customization

### LaTeX Template
Modify `backend/templates/resume.tex.j2` to customize:
- Resume layout and styling
- Section ordering
- Font choices and colors
- Spacing and margins

### Frontend Styling
Update Tailwind classes in React components to modify:
- Color schemes
- Layout responsiveness
- Component styling
- Typography

### AI Prompts
Edit the prompt in `backend/gemini.py` to adjust:
- Content generation style
- Section emphasis
- Keyword optimization
- Output format

## 🐛 Troubleshooting

### Common Issues

**1. Gemini API Errors**
```
Error: API key not found
```
- Ensure `.env` file contains valid `GEMINI_API_KEY`
- Verify API key is active in Google AI Studio

**2. LaTeX Compilation Errors**
```
Error: pdflatex command not found
```
- Install LaTeX distribution for your OS
- Ensure `pdflatex` is in system PATH

**3. Frontend API Connection**
```
Error: Network Error
```
- Ensure backend is running on port 8501
- Check if CORS is properly configured

**4. PDF Generation Issues**
```
Error: LaTeX compilation failed
```
- Check LaTeX installation
- Verify template syntax in `resume.tex.j2`
- Review LaTeX logs for specific errors

### Development Tips

**Backend Development:**
```bash
# Run with auto-reload
streamlit run app.py --server.runOnSave true
```

**Frontend Development:**
```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 API Endpoints

### Backend Endpoints (Streamlit)
- `GET /` - Main application interface
- `POST /generate-resume` - Generate resume content
- `POST /generate-pdf` - Create PDF download

## 🔒 Security Considerations

- **API Keys**: Never commit API keys to version control
- **Input Validation**: Sanitize user inputs before processing
- **Rate Limiting**: Consider implementing rate limits for API calls
- **CORS**: Configure appropriate CORS policies for production

## 🚀 Deployment

### Backend Deployment
```bash
# Using Streamlit Cloud
streamlit run app.py --server.port $PORT

# Using Docker
docker build -t resullme-backend .
docker run -p 8501:8501 resullme-backend
```

### Frontend Deployment
```bash
# Build for production
npm run build

# Deploy to Vercel, Netlify, or similar
# Point build directory to 'dist/'
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Google Gemini API for AI content generation
- Streamlit for rapid backend development
- React and Vite for modern frontend tooling
- LaTeX community for document formatting standards

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section above
- Review the configuration options

---

**Happy Resume Building! 🎉**