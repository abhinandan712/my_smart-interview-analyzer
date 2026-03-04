# 🎯 Smart Interview Analyzer

A full-stack AI-powered application that analyzes interview responses and provides intelligent feedback using OpenAI's GPT.

## Features

- 📝 Interactive interview questions
- 🤖 AI-powered response analysis
- 📊 Scoring system (0-100)
- ✅ Identifies strengths in answers
- 💡 Suggests improvements
- 📈 Overall feedback and recommendations

## Tech Stack

**Backend:**
- Python Flask
- OpenAI API (GPT-3.5)
- Flask-CORS

**Frontend:**
- React 18
- Vite
- Axios

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- OpenAI API Key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
venv\Scripts\activate  # Windows
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```bash
copy .env.example .env
```

5. Add your OpenAI API key to `.env`:
```
OPENAI_API_KEY=sk-your-actual-key-here
```

6. Run the backend:
```bash
python app.py
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## Usage

1. Open `http://localhost:3000` in your browser
2. Read the interview question
3. Type your answer in the text area
4. Click "Analyze Response"
5. Review the AI-generated feedback including:
   - Score (0-100)
   - Strengths
   - Areas for improvement
   - Overall feedback
6. Click "Next Question" to continue

## API Endpoints

### GET /api/questions
Returns a list of interview questions

### POST /api/analyze
Analyzes an interview response
```json
{
  "question": "Tell me about yourself",
  "answer": "Your answer here"
}
```

## Project Structure

```
smart-interview-analyzer/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── .env.example
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Future Enhancements

- Voice recording for answers
- Multiple interview categories (technical, behavioral, etc.)
- Save and track progress
- Compare answers over time
- Export analysis reports

## License

MIT
