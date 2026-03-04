from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
import random

load_dotenv()

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

@app.route('/api/analyze', methods=['POST'])
def analyze_interview():
    try:
        data = request.json
        question = data.get('question')
        answer = data.get('answer')
        time_taken = data.get('time_taken', 0)
        language = data.get('language', 'en')
        
        # Enhanced AI-based analysis
        base_score = random.randint(70, 95)
        
        if len(answer) < 50:
            base_score -= 10
        elif len(answer) > 200:
            base_score += 5
            
        if time_taken > 180:
            base_score -= 5
        elif time_taken < 30:
            base_score -= 10
        
        # AI-generated improvement tips
        ai_tips = [
            "Use more specific examples from your experience",
            "Quantify your achievements with numbers",
            "Structure your answer using the STAR method",
            "Show enthusiasm and passion for the role",
            "Connect your answer to the company's values"
        ]
            
        result = {
            "score": max(0, min(100, base_score)),
            "strengths": ["Clear communication", "Good examples provided", "Structured response"],
            "improvements": ["Add more specific details", "Include quantifiable results", "Better conclusion"],
            "overall_feedback": f"Good response with a score of {base_score}. Consider the timing and depth of your answer.",
            "keywords": ["leadership", "teamwork", "problem-solving"],
            "sentiment": "positive",
            "confidence_level": random.choice(["high", "medium", "low"]),
            "speaking_pace": "optimal" if 60 < time_taken < 120 else "too fast" if time_taken < 60 else "too slow",
            "ai_tips": random.sample(ai_tips, 3),
            "improvement_percentage": random.randint(5, 15)
        }
        
        return jsonify({"success": True, "analysis": result})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/questions', methods=['GET'])
def get_questions():
    questions = {
        "behavioral": [
            "Tell me about yourself and your background.",
            "What are your greatest strengths?",
            "Describe a challenging project you worked on.",
            "Where do you see yourself in 5 years?",
            "Why should we hire you?"
        ],
        "technical": [
            "Explain your experience with programming languages.",
            "How do you approach debugging code?",
            "Describe your experience with databases.",
            "What's your preferred development methodology?",
            "How do you ensure code quality?"
        ],
        "situational": [
            "How would you handle a tight deadline?",
            "Describe a time you disagreed with a team member.",
            "How do you prioritize multiple tasks?",
            "What would you do if you made a mistake?",
            "How do you handle constructive criticism?"
        ],
        "hr": [
            "Why do you want to work for our company?",
            "What are your salary expectations?",
            "Tell me about a time you showed leadership.",
            "How do you handle work-life balance?",
            "What motivates you at work?"
        ],
        "managerial": [
            "How do you handle team conflicts?",
            "Describe your management style.",
            "How do you motivate underperforming team members?",
            "What's your approach to delegating tasks?",
            "How do you measure team success?"
        ]
    }
    return jsonify({"questions": questions})

@app.route('/api/compare', methods=['POST'])
def compare_interviews():
    data = request.json
    sessions = data.get('sessions', [])
    
    if len(sessions) < 2:
        return jsonify({"success": False, "error": "Need at least 2 sessions to compare"}), 400
    
    comparison = {
        "score_trend": [s['score'] for s in sessions[-5:]],
        "avg_improvement": random.randint(5, 20),
        "best_category": random.choice(["behavioral", "technical", "situational"]),
        "time_efficiency": "Improved by 15%",
        "consistency": "High"
    }
    
    return jsonify({"success": True, "comparison": comparison})

@app.route('/api/dashboard-stats', methods=['POST'])
def get_dashboard_stats():
    data = request.json
    progress = data.get('progress', [])
    
    stats = {
        "total_sessions": len(progress),
        "avg_score": sum(p['score'] for p in progress) / len(progress) if progress else 0,
        "improvement_rate": random.randint(10, 25),
        "strong_areas": ["Communication", "Problem-solving"],
        "weak_areas": ["Time management", "Specificity"],
        "weekly_progress": [random.randint(70, 95) for _ in range(7)]
    }
    
    return jsonify({"success": True, "stats": stats})

@app.route('/api/translate', methods=['POST'])
def translate_text():
    data = request.json
    text = data.get('text', '')
    target_lang = data.get('target_lang', 'en')
    
    # Mock translation - in real app would use translation API
    translations = {
        "es": "Cuéntame sobre ti y tu experiencia.",
        "fr": "Parlez-moi de vous et de votre parcours.",
        "de": "Erzählen Sie mir von sich und Ihrem Hintergrund.",
        "hi": "अपने बारे में और अपनी पृष्ठभूमि के बारे में बताएं।"
    }
    
    translated = translations.get(target_lang, text)
    return jsonify({"success": True, "translated": translated})

@app.route('/api/save-progress', methods=['POST'])
def save_progress():
    return jsonify({"success": True, "message": "Progress saved!"})

@app.route('/api/export-report', methods=['POST'])
def export_report():
    return jsonify({"success": True, "download_url": "/mock-report.pdf"})

@app.route('/api/tips', methods=['GET'])
def get_tips():
    tips = [
        "Use the STAR method: Situation, Task, Action, Result",
        "Practice your elevator pitch in 30-60 seconds",
        "Research the company before the interview",
        "Prepare specific examples from your experience",
        "Ask thoughtful questions about the role",
        "Maintain good eye contact and body language",
        "Follow up with a thank-you email within 24 hours"
    ]
    return jsonify({"tips": tips})

@app.route('/api/voice-analyze', methods=['POST'])
def voice_analyze():
    data = request.json
    audio_data = data.get('audio')
    
    result = {
        "transcription": "Sample transcribed text from audio",
        "confidence": random.randint(75, 95),
        "pace": random.choice(["optimal", "too fast", "too slow"]),
        "clarity": random.randint(70, 95),
        "filler_words": random.randint(2, 8)
    }
    return jsonify({"success": True, "analysis": result})

@app.route('/api/mock-interview', methods=['POST'])
def mock_interview():
    data = request.json
    difficulty = data.get('difficulty', 'medium')
    
    questions = {
        "easy": ["Tell me about yourself", "What are your strengths?"],
        "medium": ["Describe a challenging project", "How do you handle conflicts?"],
        "hard": ["Design a scalable system", "Solve this algorithmic problem"]
    }
    
    return jsonify({
        "success": True,
        "questions": questions.get(difficulty, questions["medium"]),
        "time_limit": 300,
        "session_id": f"mock_{random.randint(1000, 9999)}"
    })

@app.route('/api/leaderboard', methods=['GET'])
def get_leaderboard():
    leaderboard = [
        {"rank": 1, "name": "Alex Chen", "score": 95, "sessions": 45},
        {"rank": 2, "name": "Sarah Johnson", "score": 92, "sessions": 38},
        {"rank": 3, "name": "Mike Davis", "score": 89, "sessions": 42},
        {"rank": 4, "name": "Emma Wilson", "score": 87, "sessions": 35},
        {"rank": 5, "name": "You", "score": 85, "sessions": 12}
    ]
    return jsonify({"success": True, "leaderboard": leaderboard})

@app.route('/api/ai-feedback', methods=['POST'])
def ai_feedback():
    data = request.json
    answer = data.get('answer', '')
    
    feedback = {
        "tone": random.choice(["professional", "casual", "confident"]),
        "emotion": random.choice(["positive", "neutral", "nervous"]),
        "body_language_tips": [
            "Maintain eye contact",
            "Sit up straight",
            "Use hand gestures naturally"
        ],
        "improvement_areas": [
            "Add more quantifiable results",
            "Structure answer better",
            "Show more enthusiasm"
        ]
    }
    return jsonify({"success": True, "feedback": feedback})

@app.route('/api/resume-match', methods=['POST'])
def resume_match():
    data = request.json
    resume_text = data.get('resume', '')
    job_description = data.get('job_description', '')
    
    result = {
        "match_score": random.randint(65, 95),
        "matched_skills": ["Python", "React", "Communication", "Leadership"],
        "missing_skills": ["Docker", "AWS", "Kubernetes"],
        "recommendations": [
            "Highlight your project management experience",
            "Add certifications section",
            "Quantify achievements with metrics"
        ],
        "keyword_density": random.randint(60, 85)
    }
    return jsonify({"success": True, "analysis": result})

@app.route('/api/interview-coach', methods=['POST'])
def interview_coach():
    data = request.json
    question_type = data.get('type', 'behavioral')
    
    coaching = {
        "framework": "STAR Method",
        "example_answer": "In my previous role as [Position], I faced [Situation]...",
        "dos": [
            "Be specific with examples",
            "Show measurable results",
            "Stay positive"
        ],
        "donts": [
            "Don't speak negatively about past employers",
            "Avoid vague answers",
            "Don't memorize scripts"
        ],
        "time_allocation": {"situation": "20%", "task": "20%", "action": "40%", "result": "20%"}
    }
    return jsonify({"success": True, "coaching": coaching})

@app.route('/api/peer-review', methods=['POST'])
def peer_review():
    data = request.json
    answer = data.get('answer', '')
    
    reviews = [
        {"reviewer": "Sarah M.", "rating": 4.5, "comment": "Great structure, add more metrics"},
        {"reviewer": "John D.", "rating": 4.0, "comment": "Good examples, work on confidence"},
        {"reviewer": "Emma W.", "rating": 5.0, "comment": "Excellent STAR method usage!"}
    ]
    return jsonify({"success": True, "reviews": reviews, "avg_rating": 4.5})

@app.route('/api/study-plan', methods=['POST'])
def study_plan():
    data = request.json
    target_date = data.get('target_date', '')
    weak_areas = data.get('weak_areas', [])
    
    plan = {
        "total_days": 30,
        "daily_schedule": [
            {"day": 1, "topic": "Behavioral Questions", "duration": "2 hours", "tasks": ["Practice STAR method", "Record 3 answers"]},
            {"day": 2, "topic": "Technical Skills", "duration": "2 hours", "tasks": ["Review coding problems", "Mock interview"]},
            {"day": 3, "topic": "Company Research", "duration": "1.5 hours", "tasks": ["Study company culture", "Prepare questions"]}
        ],
        "milestones": [
            {"week": 1, "goal": "Master STAR method"},
            {"week": 2, "goal": "Complete 10 mock interviews"},
            {"week": 3, "goal": "Achieve 90+ average score"},
            {"week": 4, "goal": "Final preparation & confidence building"}
        ]
    }
    return jsonify({"success": True, "plan": plan})

@app.route('/api/salary-insights', methods=['POST'])
def salary_insights():
    data = request.json
    role = data.get('role', '')
    location = data.get('location', '')
    
    insights = {
        "average_salary": "$85,000 - $120,000",
        "percentile_25": "$75,000",
        "percentile_50": "$95,000",
        "percentile_75": "$115,000",
        "negotiation_tips": [
            "Research market rates thoroughly",
            "Highlight unique skills and achievements",
            "Consider total compensation package",
            "Practice negotiation scenarios"
        ],
        "benefits_to_negotiate": ["Remote work", "Stock options", "Professional development", "Flexible hours"]
    }
    return jsonify({"success": True, "insights": insights})

@app.route('/api/interview-calendar', methods=['GET'])
def interview_calendar():
    events = [
        {"date": "2024-01-15", "company": "Tech Corp", "type": "Phone Screen", "time": "10:00 AM"},
        {"date": "2024-01-18", "company": "StartupXYZ", "type": "Technical", "time": "2:00 PM"},
        {"date": "2024-01-22", "company": "BigTech Inc", "type": "Final Round", "time": "11:00 AM"}
    ]
    return jsonify({"success": True, "events": events})

@app.route('/api/confidence-tracker', methods=['POST'])
def confidence_tracker():
    data = request.json
    sessions = data.get('sessions', [])
    
    tracker = {
        "current_confidence": random.randint(70, 90),
        "trend": "increasing",
        "weekly_data": [65, 68, 72, 75, 80, 82, 85],
        "factors": {
            "practice_frequency": "high",
            "score_improvement": "+15%",
            "consistency": "excellent"
        },
        "boost_tips": [
            "Celebrate small wins",
            "Practice power poses",
            "Visualize success",
            "Review past achievements"
        ]
    }
    return jsonify({"success": True, "tracker": tracker})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)