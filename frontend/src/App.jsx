import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = 'http://localhost:5000/api'

function App() {
  const [questions, setQuestions] = useState({})
  const [category, setCategory] = useState('behavioral')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answer, setAnswer] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState([])
  const [timer, setTimer] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [tips, setTips] = useState([])
  const [activeView, setActiveView] = useState('interview')
  const [searchQuery, setSearchQuery] = useState('')
  const [notifications, setNotifications] = useState([])
  const [showNotifications, setShowNotifications] = useState(false)
  const [practiceStreak, setPracticeStreak] = useState(0)
  const [achievements, setAchievements] = useState([])
  const [language, setLanguage] = useState('en')
  const [dashboardStats, setDashboardStats] = useState(null)
  const [comparisonData, setComparisonData] = useState(null)
  const [voiceMode, setVoiceMode] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [leaderboard, setLeaderboard] = useState([])
  const [mockInterview, setMockInterview] = useState(null)
  const [resumeMatch, setResumeMatch] = useState(null)
  const [studyPlan, setStudyPlan] = useState(null)
  const [confidenceData, setConfidenceData] = useState(null)
  const [calendarEvents, setCalendarEvents] = useState([])
  const [peerReviews, setPeerReviews] = useState(null)
  const [mediaRecorder, setMediaRecorder] = useState(null)
  const [audioChunks, setAudioChunks] = useState([])

  useEffect(() => {
    axios.get(`${API_URL}/questions`)
      .then(res => setQuestions(res.data.questions))
      .catch(err => console.error(err))
    
    axios.get(`${API_URL}/tips`)
      .then(res => {
        setTips(res.data.tips)
        setAchievements([
          { id: 1, name: 'First Steps', description: 'Complete your first interview', unlocked: false, icon: '🎯' },
          { id: 2, name: 'Perfect Score', description: 'Score 100/100 on any question', unlocked: false, icon: '⭐' },
          { id: 3, name: 'Streak Master', description: 'Practice 5 days in a row', unlocked: false, icon: '🔥' },
          { id: 4, name: 'Category Expert', description: 'Complete all questions in a category', unlocked: false, icon: '🏆' }
        ])
      })
      .catch(err => console.error(err))
  }, [])

  useEffect(() => {
    let interval
    if (isTimerRunning) {
      interval = setInterval(() => setTimer(timer => timer + 1), 1000)
    }
    return () => clearInterval(interval)
  }, [isTimerRunning])

  const handleAnalyze = async () => {
    setLoading(true)
    setIsTimerRunning(false)
    
    try {
      const res = await axios.post(`${API_URL}/analyze`, {
        question: questions[category]?.[currentQuestion],
        answer: answer,
        time_taken: timer,
        language: language
      })
      const result = res.data.analysis
      setAnalysis(result)
      setProgress(prev => [...prev, {
        category,
        question: questions[category]?.[currentQuestion],
        answer,
        score: result.score,
        time_taken: timer,
        timestamp: new Date().toISOString()
      }])
      
      checkAchievements(result.score)
      addNotification(`Great job! You scored ${result.score}/100`, 'success')
    } catch (err) {
      alert('Error analyzing response: ' + err.message)
    }
    setLoading(false)
  }

  const handleNext = () => {
    setAnswer('')
    setAnalysis(null)
    setTimer(0)
    setCurrentQuestion(prev => (prev + 1) % (questions[category]?.length || 1))
  }

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory)
    setCurrentQuestion(0)
    setAnswer('')
    setAnalysis(null)
    setTimer(0)
    setIsTimerRunning(false)
  }

  const startTimer = () => {
    setTimer(0)
    setIsTimerRunning(true)
  }

  const saveProgress = async () => {
    try {
      await axios.post(`${API_URL}/save-progress`, { progress })
      alert('Progress saved!')
    } catch (err) {
      alert('Error saving progress')
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getScoreClass = (score) => {
    if (score >= 90) return 'excellent'
    if (score >= 80) return 'good'
    if (score >= 70) return 'average'
    return 'needs-improvement'
  }

  const addNotification = (message, type = 'info') => {
    const notification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date().toISOString()
    }
    setNotifications(prev => [notification, ...prev.slice(0, 4)])
    
    if (type === 'achievement') {
      document.body.style.animation = 'celebrate 0.5s ease'
      setTimeout(() => {
        document.body.style.animation = ''
      }, 500)
    }
    
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id))
    }, 5000)
  }

  const checkAchievements = (score) => {
    setAchievements(prev => prev.map(achievement => {
      if (achievement.id === 1 && !achievement.unlocked && progress.length === 0) {
        addNotification(`Achievement Unlocked: ${achievement.name}!`, 'achievement')
        return { ...achievement, unlocked: true }
      }
      if (achievement.id === 2 && !achievement.unlocked && score === 100) {
        addNotification(`Achievement Unlocked: ${achievement.name}!`, 'achievement')
        return { ...achievement, unlocked: true }
      }
      return achievement
    }))
  }

  const getFilteredTips = () => {
    if (!searchQuery) return tips
    return tips.filter(tip => tip.toLowerCase().includes(searchQuery.toLowerCase()))
  }

  const exportData = () => {
    const data = {
      progress,
      achievements,
      exportDate: new Date().toISOString()
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `interview-data-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    addNotification('Data exported successfully!', 'success')
  }

  const loadDashboard = async () => {
    try {
      const res = await axios.post(`${API_URL}/dashboard-stats`, { progress })
      setDashboardStats(res.data.stats)
    } catch (err) {
      console.error(err)
    }
  }

  const compareInterviews = async () => {
    if (progress.length < 2) {
      addNotification('Need at least 2 sessions to compare', 'info')
      return
    }
    try {
      const res = await axios.post(`${API_URL}/compare`, { sessions: progress })
      setComparisonData(res.data.comparison)
      addNotification('Comparison loaded successfully!', 'success')
    } catch (err) {
      addNotification('Error loading comparison data', 'info')
    }
  }

  const startVoiceRecording = async () => {
    try {
      addNotification('Requesting microphone access...', 'info')
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      addNotification('✅ Microphone access granted!', 'success')
      
      const recorder = new MediaRecorder(stream)
      const chunks = []
      
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data)
      }
      
      recorder.onstop = () => {
        const mockTranscription = "This is a sample transcribed answer from your voice recording. In a real implementation, this would be your actual spoken words converted to text using speech recognition API."
        setAnswer(mockTranscription)
        addNotification('Voice recorded and transcribed!', 'success')
        stream.getTracks().forEach(track => track.stop())
      }
      
      recorder.start()
      setMediaRecorder(recorder)
      setIsRecording(true)
      addNotification('🎤 Recording... Speak now!', 'info')
      
      setTimeout(() => {
        if (recorder && recorder.state === 'recording') {
          recorder.stop()
          setIsRecording(false)
        }
      }, 10000)
    } catch (err) {
      if (err.name === 'NotAllowedError') {
        addNotification('❌ Microphone access denied. Click 🎤 icon in address bar to allow.', 'info')
      } else if (err.name === 'NotFoundError') {
        addNotification('❌ No microphone found. Please connect a microphone.', 'info')
      } else {
        addNotification('❌ Error: ' + err.message, 'info')
      }
      console.error(err)
    }
  }
  
  const stopVoiceRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop()
      setIsRecording(false)
    }
  }

  const loadLeaderboard = async () => {
    try {
      const res = await axios.get(`${API_URL}/leaderboard`)
      setLeaderboard(res.data.leaderboard)
    } catch (err) {
      console.error(err)
    }
  }

  const startMockInterview = async (difficulty) => {
    try {
      const res = await axios.post(`${API_URL}/mock-interview`, { difficulty })
      setMockInterview(res.data)
      addNotification(`Mock interview started: ${difficulty} level`, 'success')
    } catch (err) {
      addNotification('Error starting mock interview', 'info')
    }
  }

  const analyzeResume = async (resumeText, jobDesc) => {
    if (!resumeText || !jobDesc) {
      addNotification('Please fill both resume and job description', 'info')
      return
    }
    try {
      const res = await axios.post(`${API_URL}/resume-match`, { resume: resumeText, job_description: jobDesc })
      setResumeMatch(res.data.analysis)
      addNotification(`Resume match: ${res.data.analysis.match_score}%`, 'success')
    } catch (err) {
      addNotification('Error analyzing resume', 'info')
    }
  }

  const generateStudyPlan = async () => {
    if (!studyPlan) {
      try {
        const res = await axios.post(`${API_URL}/study-plan`, { target_date: '2024-02-01', weak_areas: ['technical'] })
        setStudyPlan(res.data.plan)
        addNotification('Study plan generated!', 'success')
      } catch (err) {
        addNotification('Error generating plan', 'info')
      }
    }
  }

  const loadConfidenceTracker = async () => {
    if (!confidenceData) {
      try {
        const res = await axios.post(`${API_URL}/confidence-tracker`, { sessions: progress })
        setConfidenceData(res.data.tracker)
        addNotification('Confidence data loaded!', 'success')
      } catch (err) {
        console.error(err)
      }
    }
  }

  const loadCalendar = async () => {
    if (calendarEvents.length === 0) {
      try {
        const res = await axios.get(`${API_URL}/interview-calendar`)
        setCalendarEvents(res.data.events)
        addNotification('Calendar loaded!', 'success')
      } catch (err) {
        console.error(err)
      }
    }
  }

  const requestPeerReview = async (answer) => {
    try {
      const res = await axios.post(`${API_URL}/peer-review`, { answer })
      setPeerReviews(res.data)
      addNotification('Peer reviews received!', 'success')
    } catch (err) {
      addNotification('Error getting reviews', 'info')
    }
  }

  return (
    <div className="app-layout">
      <div className="sidebar">
        <div className="logo">
          <div className="logo-container">
            <svg className="logo-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor: '#667eea', stopOpacity: 1}} />
                  <stop offset="100%" style={{stopColor: '#764ba2', stopOpacity: 1}} />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="45" fill="url(#logoGradient)" />
              <path d="M 30 45 Q 50 25 70 45" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" />
              <circle cx="35" cy="42" r="3" fill="white" />
              <circle cx="65" cy="42" r="3" fill="white" />
              <path d="M 35 60 Q 50 70 65 60" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" />
              <rect x="25" y="75" width="50" height="8" rx="4" fill="white" opacity="0.8" />
            </svg>
            <div className="logo-text">
              <h2>Interview Analyzer</h2>
              <span className="logo-tagline">AI-Powered Assessment</span>
            </div>
          </div>
        </div>
        
        <nav className="menu">
          <button className={activeView === 'interview' ? 'active' : ''} onClick={() => setActiveView('interview')}>
            📝 Interview Practice
          </button>
          <button className={activeView === 'progress' ? 'active' : ''} onClick={() => setActiveView('progress')}>
            📊 Progress Report
          </button>
          <button className={activeView === 'tips' ? 'active' : ''} onClick={() => setActiveView('tips')}>
            💡 Interview Tips
          </button>
          <button className={activeView === 'dashboard' ? 'active' : ''} onClick={() => setActiveView('dashboard')}>
            📈 Dashboard
          </button>
          <button className={activeView === 'compare' ? 'active' : ''} onClick={() => setActiveView('compare')}>
            🔁 Compare
          </button>
          <button className={activeView === 'settings' ? 'active' : ''} onClick={() => setActiveView('settings')}>
            ⚙️ Settings
          </button>
          <button className={activeView === 'leaderboard' ? 'active' : ''} onClick={() => { setActiveView('leaderboard'); loadLeaderboard(); }}>
            🏆 Leaderboard
          </button>
          <button className={activeView === 'mock' ? 'active' : ''} onClick={() => setActiveView('mock')}>
            🎭 Mock Interview
          </button>
          <button className={activeView === 'resume' ? 'active' : ''} onClick={() => setActiveView('resume')}>
            📄 Resume Match
          </button>
          <button className={activeView === 'study' ? 'active' : ''} onClick={() => { setActiveView('study'); generateStudyPlan(); }}>
            📚 Study Plan
          </button>
          <button className={activeView === 'confidence' ? 'active' : ''} onClick={() => { setActiveView('confidence'); loadConfidenceTracker(); }}>
            💪 Confidence
          </button>
          <button className={activeView === 'calendar' ? 'active' : ''} onClick={() => { setActiveView('calendar'); loadCalendar(); }}>
            📅 Calendar
          </button>
        </nav>
        
        <div className="sidebar-footer">
          <button onClick={() => setShowNotifications(!showNotifications)} className="notification-btn" style={{position: 'relative'}}>
            🔔 
            {notifications.length > 0 && (
              <span className="notification-badge">{notifications.length}</span>
            )}
          </button>
          <button onClick={saveProgress} className="save-btn">💾 Save</button>
          <button onClick={exportData} className="export-btn">📤 Export</button>
        </div>
      </div>
      
      <div className="main-content">
        {showNotifications && (
          <div className="notifications-panel">
            <h4>🔔 Notifications</h4>
            {notifications.length > 0 ? (
              notifications.map(notification => (
                <div key={notification.id} className={`notification ${notification.type}`}>
                  <span>{notification.message}</span>
                  <small>{new Date(notification.timestamp).toLocaleTimeString()}</small>
                </div>
              ))
            ) : (
              <p>No new notifications</p>
            )}
          </div>
        )}
        
        <div className="quick-stats">
          <div className="quick-stat">
            <span className="stat-icon">🎯</span>
            <span>Sessions: <strong>{progress.length}</strong></span>
          </div>
          <div className="quick-stat">
            <span className="stat-icon">📈</span>
            <span>Avg: <strong>{progress.length ? Math.round(progress.reduce((sum, p) => sum + p.score, 0) / progress.length) : 0}%</strong></span>
          </div>
          <div className="quick-stat">
            <span className="stat-icon">🔥</span>
            <span>Streak: <strong>{practiceStreak}</strong></span>
          </div>
          <div className="quick-stat">
            <span className="stat-icon">🏆</span>
            <span>Achievements: <strong>{achievements.filter(a => a.unlocked).length}/{achievements.length}</strong></span>
          </div>
        </div>

        {activeView === 'interview' && (
          <div className="interview-view">
            <h1>Smart Interview Practice</h1>
            
            <div className="categories">
              {Object.keys(questions).map(cat => (
                <button key={cat} onClick={() => handleCategoryChange(cat)} className={category === cat ? 'active' : ''}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>

            {questions[category]?.length > 0 && (
              <div className="question-section">
                <div className="question-header">
                  <div className="question-number">
                    Question {currentQuestion + 1} of {questions[category]?.length}
                  </div>
                  <div className="timer">
                    ⏱️ {formatTime(timer)}
                    <button onClick={startTimer}>Start Timer</button>
                  </div>
                </div>
                
                <h2>{questions[category]?.[currentQuestion]}</h2>
                
                <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Type your answer here..." disabled={loading} />
                
                <button onClick={handleAnalyze} disabled={!answer || loading}>
                  {loading ? 'Analyzing...' : 'Analyze Response'}
                </button>
                {!isRecording ? (
                  <button onClick={startVoiceRecording} style={{marginLeft: '12px', background: '#ed8936'}}>
                    🎤 Voice Answer
                  </button>
                ) : (
                  <button onClick={stopVoiceRecording} style={{marginLeft: '12px', background: '#f56565'}}>
                    🔴 Stop Recording
                  </button>
                )}
              </div>
            )}

            {analysis && (
              <div className="analysis-section">
                <div className="score">Score: {analysis.score}/100</div>
                
                <div className="feedback-box">
                  <h4>✅ Strengths</h4>
                  <ul>
                    {analysis.strengths?.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
                
                <div className="feedback-box">
                  <h4>💡 Areas for Improvement</h4>
                  <ul>
                    {analysis.improvements?.map((imp, i) => <li key={i}>{imp}</li>)}
                  </ul>
                </div>
                
                <div className="feedback-box">
                  <h4>📝 Overall Feedback</h4>
                  <p>{analysis.overall_feedback}</p>
                </div>
                
                {analysis.ai_tips && (
                  <div className="feedback-box">
                    <h4>🤖 AI-Generated Tips</h4>
                    <ul>
                      {analysis.ai_tips.map((tip, i) => <li key={i}>{tip}</li>)}
                    </ul>
                  </div>
                )}
                
                <div style={{display: 'flex', gap: '12px', marginTop: '16px'}}>
                  <button onClick={handleNext}>Next Question</button>
                  <button onClick={() => requestPeerReview(answer)} style={{background: '#ed8936'}}>Get Peer Review</button>
                </div>
                
                {peerReviews && (
                  <div className="feedback-box" style={{marginTop: '16px'}}>
                    <h4>👥 Peer Reviews (Avg: {peerReviews.avg_rating}⭐)</h4>
                    {peerReviews.reviews.map((review, i) => (
                      <div key={i} style={{padding: '12px', background: 'white', borderRadius: '8px', marginBottom: '8px'}}>
                        <strong>{review.reviewer}</strong> - {review.rating}⭐
                        <p style={{margin: '4px 0 0 0', fontSize: '13px'}}>{review.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        
        {activeView === 'dashboard' && (
          <div className="dashboard-view">
            <h1>📊 Performance Dashboard</h1>
            <button onClick={loadDashboard} style={{marginBottom: '20px'}}>Load Dashboard</button>
            
            {dashboardStats && (
              <div>
                <div className="stats-grid">
                  <div className="stat-card">
                    <h3>Total Sessions</h3>
                    <div className="stat-value">{dashboardStats.total_sessions}</div>
                  </div>
                  <div className="stat-card">
                    <h3>Average Score</h3>
                    <div className="stat-value">{Math.round(dashboardStats.avg_score)}/100</div>
                  </div>
                  <div className="stat-card">
                    <h3>Improvement Rate</h3>
                    <div className="stat-value">+{dashboardStats.improvement_rate}%</div>
                  </div>
                </div>
                
                <div className="performance-charts">
                  <div className="chart-section">
                    <h3>📈 Weekly Progress</h3>
                    <div className="score-chart">
                      {dashboardStats.weekly_progress.map((score, i) => (
                        <div key={i} className="score-bar">
                          <div className="bar" style={{height: `${score}%`, background: '#4299e1'}}></div>
                          <div className="bar-label">{score}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="category-breakdown">
                    <h3>🎯 Strong & Weak Areas</h3>
                    <div style={{marginBottom: '16px'}}>
                      <h4 style={{color: '#48bb78', marginBottom: '8px'}}>✅ Strong Areas</h4>
                      {dashboardStats.strong_areas.map((area, i) => (
                        <div key={i} style={{padding: '8px', background: '#f0fff4', borderRadius: '6px', marginBottom: '4px'}}>
                          {area}
                        </div>
                      ))}
                    </div>
                    <div>
                      <h4 style={{color: '#f56565', marginBottom: '8px'}}>⚠️ Weak Areas</h4>
                      {dashboardStats.weak_areas.map((area, i) => (
                        <div key={i} style={{padding: '8px', background: '#fff5f5', borderRadius: '6px', marginBottom: '4px'}}>
                          {area}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        
        {activeView === 'compare' && (
          <div className="compare-view">
            <h1>🔁 Compare Interviews</h1>
            <button onClick={compareInterviews} style={{marginBottom: '20px'}}>Compare Last Sessions</button>
            
            {comparisonData && (
              <div>
                <div className="stats-grid">
                  <div className="stat-card">
                    <h3>Average Improvement</h3>
                    <div className="stat-value">+{comparisonData.avg_improvement}%</div>
                    <div className="stat-trend">Great progress!</div>
                  </div>
                  <div className="stat-card">
                    <h3>Best Category</h3>
                    <div className="stat-value">{comparisonData.best_category}</div>
                    <div className="stat-trend">Keep it up!</div>
                  </div>
                  <div className="stat-card">
                    <h3>Time Efficiency</h3>
                    <div className="stat-value">{comparisonData.time_efficiency}</div>
                    <div className="stat-trend">Faster responses</div>
                  </div>
                  <div className="stat-card">
                    <h3>Consistency</h3>
                    <div className="stat-value">{comparisonData.consistency}</div>
                    <div className="stat-trend">Stable performance</div>
                  </div>
                </div>
                
                <div className="chart-section" style={{marginTop: '24px'}}>
                  <h3>📈 Score Trend (Last 5 Sessions)</h3>
                  <div className="score-chart">
                    {comparisonData.score_trend.map((score, i) => (
                      <div key={i} className="score-bar">
                        <div className="bar" style={{height: `${score}%`, background: `linear-gradient(180deg, #48bb78, #38a169)`}}></div>
                        <div className="bar-label">{score}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeView === 'progress' && (
          <div className="progress-view">
            <h1>📊 Progress Analytics</h1>
            {progress.length > 0 ? (
              <div>
                <div className="stats-grid">
                  <div className="stat-card">
                    <h3>Total Questions</h3>
                    <div className="stat-value">{progress.length}</div>
                  </div>
                  <div className="stat-card">
                    <h3>Average Score</h3>
                    <div className="stat-value">{Math.round(progress.reduce((sum, p) => sum + p.score, 0) / progress.length)}/100</div>
                  </div>
                  <div className="stat-card">
                    <h3>Best Score</h3>
                    <div className="stat-value">{Math.max(...progress.map(p => p.score))}/100</div>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{textAlign: 'center', padding: '60px'}}>
                <h3>No Data Yet</h3>
                <button onClick={() => setActiveView('interview')}>Start Practicing</button>
              </div>
            )}
          </div>
        )}

        {activeView === 'tips' && (
          <div className="tips-view">
            <h1>💡 Interview Tips</h1>
            <div className="search-container">
              <input type="text" placeholder="Search tips..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="search-input" />
              <span className="search-icon">🔍</span>
            </div>
            <div className="tips-grid">
              {getFilteredTips().map((tip, i) => (
                <div key={i} className="enhanced-tip-card">
                  <div className="tip-header">
                    <div className="tip-number">{i + 1}</div>
                  </div>
                  <div className="tip-content">
                    <p>{tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeView === 'settings' && (
          <div className="settings-view">
            <h1>⚙️ Settings & Preferences</h1>
            
            <div className="question-section">
              <h3>🌍 Language Selection</h3>
              <select value={language} onChange={(e) => setLanguage(e.target.value)} style={{width: '100%', padding: '12px', borderRadius: '8px', border: '2px solid #e2e8f0', fontSize: '14px'}}>
                <option value="en">🇬🇧 English</option>
                <option value="es">🇪🇸 Spanish</option>
                <option value="fr">🇫🇷 French</option>
                <option value="de">🇩🇪 German</option>
                <option value="hi">🇮🇳 Hindi</option>
              </select>
            </div>
            
            <div className="question-section" style={{marginTop: '24px'}}>
              <h3>🏆 Achievements</h3>
              <div className="achievements-grid">
                {achievements.map(achievement => (
                  <div key={achievement.id} className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}>
                    <div className="achievement-icon">{achievement.icon}</div>
                    <div className="achievement-info">
                      <h4>{achievement.name}</h4>
                      <p>{achievement.description}</p>
                    </div>
                    <div className="achievement-status">
                      {achievement.unlocked ? '✓' : '🔒'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="question-section" style={{marginTop: '24px'}}>
              <h3>📋 Question Categories</h3>
              {Object.keys(questions).map(cat => {
                const catProgress = progress.filter(p => p.category === cat)
                return (
                  <div key={cat} className="category-stat" style={{marginBottom: '12px'}}>
                    <span className="cat-name">{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                    <span className="cat-score">
                      {questions[cat]?.length || 0} questions • {catProgress.length} completed
                    </span>
                  </div>
                )
              })}
            </div>
            
            <div className="question-section" style={{marginTop: '24px'}}>
              <h3>💾 Data Management</h3>
              <div style={{display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap'}}>
                <button onClick={exportData} style={{background: '#48bb78'}}>
                  📤 Export Data
                </button>
                <button onClick={() => {if(confirm('Clear all progress?')) setProgress([])}} style={{background: '#f56565'}}>
                  🗑️ Clear Progress
                </button>
              </div>
              
              <div style={{marginTop: '16px', padding: '16px', background: '#f7fafc', borderRadius: '8px'}}>
                <h4 style={{marginBottom: '12px'}}>Current Data:</h4>
                <ul style={{listStyle: 'none', padding: 0, fontSize: '14px', color: '#4a5568'}}>
                  <li style={{padding: '4px 0'}}>• Practice Sessions: {progress.length}</li>
                  <li style={{padding: '4px 0'}}>• Total Questions: {progress.length}</li>
                  <li style={{padding: '4px 0'}}>• Achievements Unlocked: {achievements.filter(a => a.unlocked).length}/{achievements.length}</li>
                  <li style={{padding: '4px 0'}}>• Data Size: ~{Math.round(JSON.stringify(progress).length / 1024)}KB</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeView === 'leaderboard' && (
          <div className="leaderboard-view">
            <h1>🏆 Global Leaderboard</h1>
            <div className="question-section">
              <table style={{width: '100%', borderCollapse: 'collapse'}}>
                <thead>
                  <tr style={{borderBottom: '2px solid #e2e8f0'}}>
                    <th style={{padding: '12px', textAlign: 'left'}}>Rank</th>
                    <th style={{padding: '12px', textAlign: 'left'}}>Name</th>
                    <th style={{padding: '12px', textAlign: 'center'}}>Avg Score</th>
                    <th style={{padding: '12px', textAlign: 'center'}}>Sessions</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((user, i) => (
                    <tr key={i} style={{borderBottom: '1px solid #e2e8f0', background: user.name === 'You' ? '#ebf8ff' : 'transparent'}}>
                      <td style={{padding: '12px', fontWeight: 'bold'}}>
                        {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : user.rank === 3 ? '🥉' : user.rank}
                      </td>
                      <td style={{padding: '12px', fontWeight: user.name === 'You' ? 'bold' : 'normal'}}>{user.name}</td>
                      <td style={{padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#48bb78'}}>{user.score}</td>
                      <td style={{padding: '12px', textAlign: 'center'}}>{user.sessions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeView === 'mock' && (
          <div className="mock-view">
            <h1>🎭 Mock Interview</h1>
            <div className="question-section">
              <h3>Select Difficulty Level</h3>
              <div style={{display: 'flex', gap: '12px', marginTop: '16px'}}>
                <button onClick={() => startMockInterview('easy')} style={{background: '#48bb78'}}>
                  😊 Easy
                </button>
                <button onClick={() => startMockInterview('medium')} style={{background: '#ed8936'}}>
                  😐 Medium
                </button>
                <button onClick={() => startMockInterview('hard')} style={{background: '#f56565'}}>
                  😰 Hard
                </button>
              </div>
              
              {mockInterview && (
                <div style={{marginTop: '24px'}}>
                  <h4>Session ID: {mockInterview.session_id}</h4>
                  <p>Time Limit: {mockInterview.time_limit}s per question</p>
                  <div style={{marginTop: '16px'}}>
                    <h4>Questions:</h4>
                    <ul>
                      {mockInterview.questions.map((q, i) => (
                        <li key={i} style={{padding: '8px 0'}}>{q}</li>
                      ))}
                    </ul>
                  </div>
                  <button onClick={() => setActiveView('interview')} style={{marginTop: '16px'}}>
                    Start Practice
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeView === 'resume' && (
          <div className="resume-view">
            <h1>📄 Resume Match Analyzer</h1>
            <div className="question-section">
              <h3>Paste Your Resume</h3>
              <textarea placeholder="Paste resume text here..." style={{minHeight: '150px'}} id="resumeText" />
              <h3 style={{marginTop: '16px'}}>Job Description</h3>
              <textarea placeholder="Paste job description here..." style={{minHeight: '150px'}} id="jobDesc" />
              <button onClick={() => analyzeResume(document.getElementById('resumeText').value, document.getElementById('jobDesc').value)} style={{marginTop: '16px'}}>
                Analyze Match
              </button>
              
              {resumeMatch && (
                <div style={{marginTop: '24px'}}>
                  <div className="stat-card" style={{background: resumeMatch.match_score >= 80 ? '#f0fff4' : '#fff5f5'}}>
                    <h3>Match Score</h3>
                    <div className="stat-value" style={{color: resumeMatch.match_score >= 80 ? '#48bb78' : '#f56565'}}>
                      {resumeMatch.match_score}%
                    </div>
                  </div>
                  
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px'}}>
                    <div style={{padding: '16px', background: '#f0fff4', borderRadius: '8px'}}>
                      <h4>✅ Matched Skills</h4>
                      <ul style={{marginTop: '8px'}}>
                        {resumeMatch.matched_skills.map((skill, i) => <li key={i}>{skill}</li>)}
                      </ul>
                    </div>
                    <div style={{padding: '16px', background: '#fff5f5', borderRadius: '8px'}}>
                      <h4>❌ Missing Skills</h4>
                      <ul style={{marginTop: '8px'}}>
                        {resumeMatch.missing_skills.map((skill, i) => <li key={i}>{skill}</li>)}
                      </ul>
                    </div>
                  </div>
                  
                  <div style={{marginTop: '16px', padding: '16px', background: '#ebf8ff', borderRadius: '8px'}}>
                    <h4>💡 Recommendations</h4>
                    <ul style={{marginTop: '8px'}}>
                      {resumeMatch.recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeView === 'study' && (
          <div className="study-view">
            <h1>📚 Personalized Study Plan</h1>
            {studyPlan && (
              <div>
                <div className="stat-card">
                  <h3>Total Preparation Days</h3>
                  <div className="stat-value">{studyPlan.total_days}</div>
                </div>
                
                <div className="question-section" style={{marginTop: '24px'}}>
                  <h3>Daily Schedule</h3>
                  {studyPlan.daily_schedule.map((day, i) => (
                    <div key={i} style={{padding: '16px', background: '#f7fafc', borderRadius: '8px', marginBottom: '12px'}}>
                      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                        <strong>Day {day.day}: {day.topic}</strong>
                        <span style={{color: '#718096'}}>{day.duration}</span>
                      </div>
                      <ul style={{fontSize: '13px', color: '#4a5568'}}>
                        {day.tasks.map((task, j) => <li key={j}>{task}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
                
                <div className="question-section" style={{marginTop: '24px'}}>
                  <h3>🎯 Weekly Milestones</h3>
                  {studyPlan.milestones.map((milestone, i) => (
                    <div key={i} style={{padding: '12px', background: '#f0fff4', borderRadius: '8px', marginBottom: '8px'}}>
                      <strong>Week {milestone.week}:</strong> {milestone.goal}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeView === 'confidence' && (
          <div className="confidence-view">
            <h1>💪 Confidence Tracker</h1>
            {confidenceData && (
              <div>
                <div className="stats-grid">
                  <div className="stat-card">
                    <h3>Current Confidence</h3>
                    <div className="stat-value">{confidenceData.current_confidence}%</div>
                    <div className="stat-trend">Trend: {confidenceData.trend}</div>
                  </div>
                  <div className="stat-card">
                    <h3>Practice Frequency</h3>
                    <div className="stat-value">{confidenceData.factors.practice_frequency}</div>
                  </div>
                  <div className="stat-card">
                    <h3>Score Improvement</h3>
                    <div className="stat-value">{confidenceData.factors.score_improvement}</div>
                  </div>
                </div>
                
                <div className="chart-section" style={{marginTop: '24px'}}>
                  <h3>📈 Weekly Confidence Trend</h3>
                  <div className="score-chart">
                    {confidenceData.weekly_data.map((score, i) => (
                      <div key={i} className="score-bar">
                        <div className="bar" style={{height: `${score}%`, background: 'linear-gradient(180deg, #667eea, #764ba2)'}}></div>
                        <div className="bar-label">{score}</div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="question-section" style={{marginTop: '24px'}}>
                  <h3>🚀 Confidence Boost Tips</h3>
                  <ul>
                    {confidenceData.boost_tips.map((tip, i) => <li key={i}>{tip}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}

        {activeView === 'calendar' && (
          <div className="calendar-view">
            <h1>📅 Interview Calendar</h1>
            <div className="question-section">
              {calendarEvents.length > 0 ? (
                calendarEvents.map((event, i) => (
                  <div key={i} style={{padding: '16px', background: '#f7fafc', borderRadius: '8px', marginBottom: '12px', borderLeft: '4px solid #667eea'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                      <strong>{event.company}</strong>
                      <span style={{color: '#718096'}}>{event.time}</span>
                    </div>
                    <div style={{fontSize: '13px', color: '#4a5568'}}>
                      <span style={{background: '#ebf8ff', padding: '4px 8px', borderRadius: '4px', marginRight: '8px'}}>{event.type}</span>
                      <span>{event.date}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p>No upcoming interviews scheduled</p>
              )}
              <button onClick={() => addNotification('Calendar sync feature coming soon!', 'info')} style={{marginTop: '16px'}}>
                + Add Interview
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App