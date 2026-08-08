import React, { useState, useEffect } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  Heart,
  Activity,
  Brain,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ArrowRight,
  Mail,
  Zap,
  PhoneCall,
  BarChart2,
  Home,
  User,
  Sliders,
  Bell,
  Moon,
  Sun,
  CheckCircle2,
  AlertTriangle,
  X,
  Settings
} from 'lucide-react';

import { predictMentalHealthState } from './ml/classifier.js';
import { voiceService } from './services/voiceService.js';
import VoiceVisualizer from './components/VoiceVisualizer.jsx';
import BreathingExercise from './components/BreathingExercise.jsx';
import EmailGenerator from './components/EmailGenerator.jsx';
import GroundingExercise from './components/GroundingExercise.jsx';
import CrisisModal from './components/CrisisModal.jsx';
import AnalyticsDashboard from './components/AnalyticsDashboard.jsx';
import ProfileSettings from './components/ProfileSettings.jsx';
import { BotanicalHeader, BotanicalFooter, BrainArtwork, QuizArtwork } from './components/BotanicalDecor.jsx';
import { GoogleIcon, FacebookIcon, AppleIcon } from './components/SocialIcons.jsx';

// 5 Core Assessment Questions
const QUESTIONS = [
  {
    id: 'workload',
    title: 'Academic & Workload Strain',
    subtitle: 'How heavy is your course load, exam pressure, and assignment deadlines right now?',
    type: 'slider',
    min: 1,
    max: 10,
    minLabel: 'Light & Easy',
    maxLabel: 'Overwhelming',
    options: [
      { label: 'Relaxed (1-3)', val: 2 },
      { label: 'Manageable (4-6)', val: 5 },
      { label: 'Heavy Strain (7-8)', val: 8 },
      { label: 'Severe (9-10)', val: 10 }
    ]
  },
  {
    id: 'sleep',
    title: 'Sleep Quality & Energy',
    subtitle: 'Over the last few nights, how restful has your sleep been?',
    type: 'slider',
    min: 1,
    max: 10,
    minLabel: 'Severe Insomnia',
    maxLabel: 'Deep Rested',
    options: [
      { label: 'All-nighter (1-3)', val: 2 },
      { label: 'Restless (4-5)', val: 4 },
      { label: 'Decent (6-8)', val: 7 },
      { label: 'Great Rest (9-10)', val: 9 }
    ]
  },
  {
    id: 'isolation',
    title: 'Campus & Social Connection',
    subtitle: 'How connected or isolated do you feel from your classmates, friends, or family?',
    type: 'slider',
    min: 1,
    max: 10,
    minLabel: 'Strong Community',
    maxLabel: 'Totally Alone',
    options: [
      { label: 'Well Connected (1-3)', val: 2 },
      { label: 'Slightly Lonely (4-6)', val: 5 },
      { label: 'Isolated (7-8)', val: 8 },
      { label: 'Cut Off (9-10)', val: 10 }
    ]
  },
  {
    id: 'burnout',
    title: 'Emotional Exhaustion',
    subtitle: 'How mentally drained are you? Do you feel like giving up on your courses?',
    type: 'slider',
    min: 1,
    max: 10,
    minLabel: 'Motivated',
    maxLabel: 'Wanting to Quit',
    options: [
      { label: 'Motivated (1-3)', val: 2 },
      { label: 'Tired but Coping (4-6)', val: 5 },
      { label: 'Burned out (7-8)', val: 8 },
      { label: 'Ready to Quit (9-10)', val: 10 }
    ]
  },
  {
    id: 'vent',
    title: 'Voice & Text Venting Space',
    subtitle: 'In your own words, speak or type how you feel about your studies, tech changes, or life right now:',
    type: 'text',
    placeholder: 'e.g. "I am feeling overwhelmed by assignment deadlines..."',
    quickPills: [
      "I'm feeling overwhelmed by deadlines",
      'Frustrated by system changes & group work',
      'Exhausted and thinking about dropping out',
      'Anxious about upcoming exams',
      'I am doing okay and keeping up fine'
    ]
  }
];

export default function App() {
  const [isMobileDevice, setIsMobileDevice] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobileDevice(window.innerWidth <= 640 || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const [themeMode, setThemeMode] = useState('dark');
  const [screenFlow, setScreenFlow] = useState('splash');
  const [authMode, setAuthMode] = useState('signup');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authConfirmPassword, setAuthConfirmPassword] = useState('');

  const [userProfile, setUserProfile] = useState({
    name: 'Alexander',
    email: 'student@university.edu',
    university: 'GIMPA University',
    major: 'Computer Science & Tech',
    voiceSpeed: 0.95,
    selectedVoice: 'default',
    privacyMode: true
  });

  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showVoiceAI, setShowVoiceAI] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({
    workload: 5,
    sleep: 6,
    isolation: 5,
    burnout: 5,
    durationDays: 7,
    ventText: ''
  });

  const [prediction, setPrediction] = useState(null);
  const [activeTool, setActiveTool] = useState(null);
  const [showCrisisModal, setShowCrisisModal] = useState(false);

  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceAudioLevels, setVoiceAudioLevels] = useState(new Array(16).fill(0.1));
  const [ttsEnabled, setTtsEnabled] = useState(true);

  useEffect(() => {
    voiceService.setAudioLevelListener((levels) => {
      setVoiceAudioLevels(levels);
    });
  }, []);

  const handleAIVoicePrompt = (text) => {
    if (!ttsEnabled) return;
    setIsSpeaking(true);
    voiceService.speak(text, () => {
      setIsSpeaking(false);
    });
  };

  const handleToggleVoice = () => {
    if (isListening) {
      voiceService.stopListening();
      setIsListening(false);
    } else {
      setIsListening(true);
      if (ttsEnabled) {
        handleAIVoicePrompt("I'm listening. Tell me how you are feeling.");
      }
      voiceService.startListening(
        (transcript) => {
          setAnswers((prev) => ({ ...prev, ventText: transcript }));
        },
        () => { setIsListening(false); }
      );
    }
  };

  const handleAuthSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setUserProfile((prev) => ({ ...prev, email: authEmail || 'student@university.edu' }));
    setScreenFlow('quizIntro');
  };

  const handleStartAssessment = () => {
    setStepIndex(0);
    setScreenFlow('dashboard');
    setActiveTab('assessment');
    if (ttsEnabled) {
      handleAIVoicePrompt("Welcome to Aura MindPulse. Let's do a quick check-in. How is your academic workload strain?");
    }
  };

  const handleAnswerSelect = (key, value) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleNextStep = () => {
    if (stepIndex < QUESTIONS.length - 1) {
      const nextIdx = stepIndex + 1;
      setStepIndex(nextIdx);
      if (ttsEnabled) {
        handleAIVoicePrompt(QUESTIONS[nextIdx].title + ". " + QUESTIONS[nextIdx].subtitle);
      }
    } else {
      runMLPrediction();
    }
  };

  const runMLPrediction = (customInput = null) => {
    const input = customInput || {
      workloadStrain: Number(answers.workload),
      sleepQuality: Number(answers.sleep),
      isolationScore: Number(answers.isolation),
      burnoutScore: Number(answers.burnout),
      durationDays: Number(answers.durationDays),
      nlpText: answers.ventText
    };

    const res = predictMentalHealthState(input);
    setPrediction(res);
    setScreenFlow('dashboard');
    setActiveTab('results');

    if (ttsEnabled) {
      const speechSummary = `Based on your responses, my machine learning model predicts your state is ${res.details?.label}. ${res.details?.summary}`;
      handleAIVoicePrompt(speechSummary);
    }

    if (res.urgency === 'CRITICAL_SAFETY_NET' || res.predictedState === 'BREAKDOWN' || res.predictedState === 'QUIT_RISK') {
      setShowCrisisModal(true);
    }
  };

  const currentQ = QUESTIONS[stepIndex];

  // Reusable inline styles
  const s = {
    card: { backgroundColor: '#1c1c1e', borderRadius: 24, padding: '1.25rem', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', marginBottom: '1.25rem' },
    cardSm: { backgroundColor: '#1c1c1e', borderRadius: 20, padding: '1rem', border: '1px solid rgba(255,255,255,0.08)' },
    onboardBg: { flex: 1, display: 'flex', flexDirection: 'column', background: 'linear-gradient(160deg, #f9f3e8 0%, #efe8d8 100%)', position: 'relative', overflow: 'hidden', paddingTop: 'max(1.25rem, env(safe-area-inset-top))', paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))', paddingLeft: '1.5rem', paddingRight: '1.5rem' },
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-0 font-sans ${themeMode === 'warm' ? 'theme-warm' : ''}`}>
      <div className="desktop-app-frame mobile-app-shell">

        {/* ── SPLASH ── */}
        {screenFlow === 'splash' && (
          <div style={s.onboardBg}>
            <BotanicalHeader />
            <BotanicalFooter />
            <div style={{ zIndex: 20, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
              <BrainArtwork />
              <h1 style={{ fontSize: '2rem', fontFamily: 'Playfair Display, Georgia, serif', fontWeight: 700, color: '#2b2823', marginTop: '1.5rem', marginBottom: '0.75rem', lineHeight: 1.2 }}>
                Take Care Of Your Mental.
              </h1>
              <p style={{ fontSize: '0.8rem', color: '#6e675d', lineHeight: 1.65, maxWidth: 280, margin: '0 auto 2.5rem', fontWeight: 500 }}>
                Are you feeling overwhelmed by anxiety and stress? Our app will help you find calm and balance in your day to day life.
              </p>
              <button onClick={() => setScreenFlow('auth')} className="btn-primary-pill" style={{ maxWidth: 300 }}>
                <span>Start Now</span>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </div>
              </button>
            </div>
          </div>
        )}

        {/* ── AUTH ── */}
        {screenFlow === 'auth' && (
          <div style={s.onboardBg}>
            <BotanicalHeader />
            <BotanicalFooter />
            <div style={{ zIndex: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <button onClick={() => setScreenFlow('splash')} style={{ width: 40, height: 40, borderRadius: '50%', background: '#fff', border: '1.5px solid #d4c9b9', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <ChevronLeft style={{ width: 20, height: 20, color: '#2b2823' }} />
              </button>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ff6038' }}>Aura MindPulse</span>
            </div>
            <div style={{ zIndex: 20, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBottom: '0.5rem' }}>
              <h1 style={{ fontSize: '2rem', fontFamily: 'Playfair Display, Georgia, serif', fontWeight: 700, color: '#2b2823', marginBottom: '0.25rem' }}>Welcome!</h1>
              <p style={{ fontSize: '0.75rem', color: '#6e675d', fontWeight: 500, marginBottom: '1.75rem' }}>Start your journey today.</p>
              <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { type: 'email', placeholder: 'Enter your email', value: authEmail, onChange: (e) => setAuthEmail(e.target.value) },
                  { type: 'password', placeholder: 'Enter your password', value: authPassword, onChange: (e) => setAuthPassword(e.target.value) },
                  ...(authMode === 'signup' ? [{ type: 'password', placeholder: 'Confirm your password', value: authConfirmPassword, onChange: (e) => setAuthConfirmPassword(e.target.value) }] : [])
                ].map((field, i) => (
                  <input key={i} type={field.type} required placeholder={field.placeholder} value={field.value} onChange={field.onChange}
                    style={{ padding: '0.9rem 1.1rem', borderRadius: 14, background: 'rgba(43,40,35,0.07)', border: '1.5px solid rgba(43,40,35,0.15)', color: '#2b2823', fontSize: '0.875rem', outline: 'none', width: '100%', fontFamily: 'inherit' }}
                  />
                ))}
                <button type="submit" className="btn-primary-pill" style={{ marginTop: '0.5rem' }}>
                  {authMode === 'signup' ? 'Create Your Account' : 'Sign In to Your Account'}
                </button>
              </form>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '1.25rem 0' }}>
                <div style={{ flex: 1, height: 1, background: '#d4c9b9' }} />
                <span style={{ fontSize: '0.7rem', color: '#8c8275', fontWeight: 600 }}>or continue with</span>
                <div style={{ flex: 1, height: 1, background: '#d4c9b9' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
                <button type="button" onClick={handleAuthSubmit} className="social-icon-btn"><GoogleIcon /></button>
                <button type="button" onClick={handleAuthSubmit} className="social-icon-btn"><FacebookIcon /></button>
                <button type="button" onClick={handleAuthSubmit} className="social-icon-btn"><AppleIcon /></button>
              </div>
              <div style={{ textAlign: 'center', fontSize: '0.75rem', color: '#6e675d' }}>
                {authMode === 'signup' ? (
                  <span>Already have an account?{' '}
                    <button onClick={() => setAuthMode('signin')} style={{ color: '#ff6038', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Sign in.</button>
                  </span>
                ) : (
                  <span>Don't have an account?{' '}
                    <button onClick={() => setAuthMode('signup')} style={{ color: '#ff6038', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Create one.</button>
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── QUIZ INTRO ── */}
        {screenFlow === 'quizIntro' && (
          <div style={s.onboardBg}>
            <BotanicalHeader />
            <BotanicalFooter />
            <div style={{ zIndex: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <button onClick={() => setScreenFlow('auth')} style={{ width: 40, height: 40, borderRadius: '50%', background: '#fff', border: '1.5px solid #d4c9b9', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <ChevronLeft style={{ width: 20, height: 20, color: '#2b2823' }} />
              </button>
              <h2 style={{ fontSize: '1.1rem', fontFamily: 'Playfair Display, Georgia, serif', fontWeight: 700, color: '#2b2823' }}>Mental Quiz!</h2>
              <div style={{ width: 40 }} />
            </div>
            <div style={{ zIndex: 20, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
              <QuizArtwork />
              <p style={{ fontSize: '0.8rem', color: '#524d45', lineHeight: 1.65, maxWidth: 280, margin: '1.5rem auto 2.5rem', fontWeight: 500 }}>
                Before we get started with our program, we need to know a few things about yourself. We recommend doing this quiz so we can correctly address your problems.
              </p>
              <button onClick={handleStartAssessment} className="btn-primary-pill" style={{ maxWidth: 300 }}>
                <span>Get Started</span>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ArrowRight style={{ width: 16, height: 16 }} />
                </div>
              </button>
              <button onClick={() => { setScreenFlow('dashboard'); setActiveTab('home'); }} style={{ marginTop: '1.25rem', fontSize: '0.75rem', fontWeight: 600, color: '#8c8275', background: 'none', border: 'none', cursor: 'pointer' }}>
                Skip Quiz →
              </button>
            </div>
          </div>
        )}

        {/* ── DASHBOARD ── */}
        {screenFlow === 'dashboard' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden' }}>

            {/* Top Profile Header */}
            <div className="top-profile-header">
              <button onClick={() => setShowSettingsModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #ff6038, #ff8533)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1rem', flexShrink: 0 }}>
                  {userProfile.name.charAt(0)}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#fff', fontFamily: 'Outfit, sans-serif' }}>Yo {userProfile.name}!</span>
                    <ChevronDown style={{ width: 14, height: 14, color: '#71717a' }} />
                  </div>
                  <span style={{ fontSize: '0.65rem', color: '#71717a', fontWeight: 500 }}>{userProfile.university}</span>
                </div>
              </button>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => setShowSettingsModal(true)} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <Bell style={{ width: 16, height: 16, color: '#a1a1aa' }} />
                  <span style={{ position: 'absolute', top: 6, right: 6, width: 6, height: 6, borderRadius: '50%', background: '#ff6038' }} />
                </button>
                <button onClick={() => setThemeMode(themeMode === 'dark' ? 'warm' : 'dark')} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {themeMode === 'dark' ? <Sun style={{ width: 16, height: 16, color: '#fbbf24' }} /> : <Moon style={{ width: 16, height: 16, color: '#818cf8' }} />}
                </button>
              </div>
            </div>

            {/* Voice status bar */}
            {(isListening || isSpeaking) && (
              <div style={{ padding: '0.5rem 1.25rem', background: '#1c1b18', borderBottom: '1px solid rgba(255,96,56,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 30 }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#fb923c', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Sparkles style={{ width: 12, height: 12, color: '#a78bfa' }} />
                  {isSpeaking ? 'Aura Speaking...' : 'Listening...'}
                </span>
                <VoiceVisualizer isActive={true} isAI={isSpeaking} audioLevels={voiceAudioLevels} />
              </div>
            )}

            {/* Scrollable content */}
            <div className="app-content-scroll">

              {/* HOME TAB */}
              {activeTab === 'home' && (
                <div>
                  <div style={s.card}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                      <div style={{ padding: '0.6rem', borderRadius: 14, background: 'rgba(255,96,56,0.15)', color: '#ff6038', flexShrink: 0 }}>
                        <Heart style={{ width: 20, height: 20 }} />
                      </div>
                      <div>
                        <span style={{ fontSize: '0.6rem', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.1em', color: '#ff6038' }}>Daily Student Check-in</span>
                        <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', fontFamily: 'Playfair Display, Georgia, serif', marginTop: 2 }}>
                          Welcome Back, {userProfile.name} 👋
                        </h2>
                      </div>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#a1a1aa', lineHeight: 1.6, marginBottom: '1rem', fontWeight: 500 }}>
                      Exam stress overloading you? Check your mental health with your ML copilot in 2 minutes.
                    </p>
                    {/* Voice row */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', borderRadius: 16, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: '1rem' }}>
                      <button onClick={handleToggleVoice} style={{ padding: '0.6rem', borderRadius: '50%', background: isListening ? '#dc2626' : '#ff6038', color: '#fff', border: 'none', cursor: 'pointer', flexShrink: 0 }}>
                        {isListening ? <MicOff style={{ width: 16, height: 16 }} /> : <Mic style={{ width: 16, height: 16 }} />}
                      </button>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>{isListening ? 'Listening...' : 'Tap for Voice AI Assistant'}</div>
                        <div style={{ fontSize: '0.65rem', color: '#71717a', marginTop: 2 }}>Speak naturally about your day</div>
                      </div>
                      <span style={{ fontSize: '0.6rem', color: '#ff6038', background: 'rgba(255,96,56,0.12)', padding: '0.25rem 0.6rem', borderRadius: 20, fontWeight: 700, border: '1px solid rgba(255,96,56,0.2)', whiteSpace: 'nowrap', flexShrink: 0 }}>Voice STT</span>
                    </div>
                    <button onClick={handleStartAssessment} className="btn-primary-pill">
                      <Brain style={{ width: 18, height: 18 }} />
                      <span>Start Mental Health Assessment</span>
                    </button>
                  </div>

                  {/* ML Card */}
                  {prediction ? (
                    <div style={{ ...s.card, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <span style={{ fontSize: '0.6rem', color: '#71717a', textTransform: 'uppercase', fontWeight: 700 }}>Latest ML State</span>
                        <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginTop: 3 }}>{prediction.details?.label}</div>
                        <div style={{ fontSize: '0.65rem', color: '#ff6038', fontWeight: 600, marginTop: 2 }}>Confidence: {prediction.confidence}%</div>
                      </div>
                      <button onClick={() => setActiveTab('results')} style={{ padding: '0.6rem 1rem', borderRadius: 12, background: '#ff6038', color: '#fff', fontSize: '0.7rem', fontWeight: 700, border: 'none', cursor: 'pointer' }}>
                        View ML State
                      </button>
                    </div>
                  ) : (
                    <div style={{ ...s.card, textAlign: 'center', paddingTop: '1.75rem', paddingBottom: '1.75rem' }}>
                      <Activity style={{ width: 30, height: 30, color: '#ff6038', margin: '0 auto 0.6rem' }} />
                      <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#fff' }}>No Active ML Diagnosis Today</h3>
                      <p style={{ fontSize: '0.7rem', color: '#71717a', marginTop: '0.35rem', lineHeight: 1.5 }}>
                        Take the 5-question mental quiz to run the machine learning model.
                      </p>
                    </div>
                  )}

                  {/* Tools */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem', padding: '0 0.25rem' }}>
                      <h3 style={{ fontSize: '0.65rem', fontWeight: 800, color: '#e4e4e7', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Student Relief Tools</h3>
                      <span style={{ fontSize: '0.6rem', color: '#ff6038', fontWeight: 700 }}>Evidence-Based</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                      {[
                        { id: 'breathing', icon: <Sparkles style={{ width: 18, height: 18 }} />, color: '#ff6038', bg: 'rgba(255,96,56,0.15)', title: '4-7-8 Breathing', sub: 'Cortisol & Panic Reset' },
                        { id: 'emailGen', icon: <Mail style={{ width: 18, height: 18 }} />, color: '#c084fc', bg: 'rgba(168,85,247,0.15)', title: 'Professor Email', sub: 'Extension Draft Helper' },
                        { id: 'grounding', icon: <Zap style={{ width: 18, height: 18 }} />, color: '#2dd4bf', bg: 'rgba(20,184,166,0.15)', title: '5-4-3-2-1 Grounding', sub: 'Sensory Reset Coach' },
                        { id: 'crisis', icon: <PhoneCall style={{ width: 18, height: 18 }} />, color: '#f87171', bg: 'rgba(239,68,68,0.15)', title: '24/7 Campus Care', sub: 'Immediate Helpline', red: true },
                      ].map((t) => (
                        <button key={t.id} onClick={() => t.id === 'crisis' ? setShowCrisisModal(true) : setActiveTool(t.id)}
                          style={{ ...s.cardSm, textAlign: 'left', display: 'flex', flexDirection: 'column', cursor: 'pointer', minHeight: 100, ...(t.red ? { borderColor: 'rgba(239,68,68,0.2)', background: 'rgba(127,29,29,0.15)' } : {}) }}>
                          <div style={{ padding: '0.5rem', width: 'fit-content', borderRadius: 12, background: t.bg, color: t.color, marginBottom: '0.6rem' }}>{t.icon}</div>
                          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: t.red ? '#fca5a5' : '#fff' }}>{t.title}</div>
                          <div style={{ fontSize: '0.65rem', color: t.red ? '#f87171' : '#71717a', marginTop: 2 }}>{t.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* CHECK-IN / ASSESSMENT TAB */}
              {activeTab === 'assessment' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {/* Progress */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#a1a1aa', fontWeight: 600, marginBottom: '0.5rem' }}>
                      <span>Question {stepIndex + 1} of 5</span>
                      <span>{Math.round(((stepIndex + 1) / 5) * 100)}%</span>
                    </div>
                    <div style={{ width: '100%', height: 6, borderRadius: 99, background: '#27272a', overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: '#ff6038', borderRadius: 99, transition: 'width 0.5s ease', width: `${((stepIndex + 1) / 5) * 100}%` }} />
                    </div>
                  </div>

                  {/* Question card */}
                  <div style={s.card}>
                    <span style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#ff6038' }}>Step {stepIndex + 1}</span>
                    <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', fontFamily: 'Playfair Display, Georgia, serif', lineHeight: 1.3, marginTop: '0.4rem', marginBottom: '0.6rem' }}>
                      {currentQ.title}
                    </h2>
                    <p style={{ fontSize: '0.72rem', color: '#a1a1aa', lineHeight: 1.6, fontWeight: 500, marginBottom: '1.25rem' }}>
                      {currentQ.subtitle}
                    </p>

                    {currentQ.type === 'slider' && (
                      <div>
                        {/* Option pills */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '1.25rem' }}>
                          {currentQ.options.map((opt) => {
                            const isSelected = answers[currentQ.id] === opt.val;
                            return (
                              <button key={opt.label} onClick={() => handleAnswerSelect(currentQ.id, opt.val)}
                                style={{ padding: '0.8rem 0.5rem', borderRadius: 14, fontSize: '0.72rem', fontWeight: 600, cursor: 'pointer', border: `1.5px solid ${isSelected ? '#ff6038' : 'rgba(255,255,255,0.1)'}`, background: isSelected ? '#ff6038' : 'rgba(255,255,255,0.04)', color: isSelected ? '#fff' : '#a1a1aa', boxShadow: isSelected ? '0 4px 14px rgba(255,96,56,0.35)' : 'none', transition: 'all 0.15s ease', textAlign: 'center', lineHeight: 1.3 }}>
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                        {/* Slider */}
                        <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                          <div style={{ textAlign: 'center', fontWeight: 700, color: '#ff6038', fontSize: '0.875rem', marginBottom: '0.75rem' }}>
                            Score: {answers[currentQ.id]} / 10
                          </div>
                          <input type="range" min={currentQ.min} max={currentQ.max} value={answers[currentQ.id]}
                            onChange={(e) => handleAnswerSelect(currentQ.id, Number(e.target.value))}
                            style={{ width: '100%', accentColor: '#ff6038', height: 6, cursor: 'pointer', display: 'block' }} />
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: '#71717a', fontWeight: 500, marginTop: '0.5rem' }}>
                            <span>{currentQ.minLabel}</span>
                            <span>{currentQ.maxLabel}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {currentQ.type === 'text' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div style={{ position: 'relative' }}>
                          <textarea rows={4} value={answers.ventText} onChange={(e) => setAnswers({ ...answers, ventText: e.target.value })}
                            placeholder={currentQ.placeholder}
                            style={{ width: '100%', padding: '0.9rem', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '0.75rem', resize: 'none', outline: 'none', lineHeight: 1.6, fontFamily: 'inherit' }} />
                          <button onClick={handleToggleVoice} style={{ position: 'absolute', bottom: 10, right: 10, padding: '0.5rem', borderRadius: 10, background: isListening ? '#dc2626' : '#ff6038', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Mic style={{ width: 14, height: 14 }} />
                          </button>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.65rem', color: '#71717a', display: 'block', marginBottom: '0.4rem' }}>Quick responses (tap to insert):</span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                            {currentQ.quickPills.map((pill) => (
                              <button key={pill} onClick={() => setAnswers({ ...answers, ventText: answers.ventText ? answers.ventText + '. ' + pill : pill })}
                                style={{ padding: '0.4rem 0.7rem', borderRadius: 10, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#a1a1aa', fontSize: '0.65rem', cursor: 'pointer', fontFamily: 'inherit' }}>
                                + {pill}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Navigation buttons */}
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <button onClick={() => setActiveTab('home')} style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                      <RotateCcw style={{ width: 18, height: 18 }} />
                    </button>
                    <button onClick={handleNextStep} className="btn-primary-pill" style={{ flex: 1 }}>
                      {stepIndex < QUESTIONS.length - 1 ? (
                        <>Next Question <ChevronRight style={{ width: 18, height: 18 }} /></>
                      ) : (
                        <><Brain style={{ width: 18, height: 18 }} /> Analyze ML Prediction</>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* ML STATE TAB */}
              {activeTab === 'results' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {prediction ? (
                    <>
                      <div style={{ ...s.card, borderColor: 'rgba(255,96,56,0.3)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                          <span style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#fb923c' }}>ML Diagnostic Result</span>
                          <span style={{ fontSize: '0.6rem', fontWeight: 700, background: 'rgba(255,96,56,0.12)', padding: '0.2rem 0.6rem', borderRadius: 20, color: '#fdba74', border: '1px solid rgba(255,96,56,0.2)' }}>{prediction.urgency}</span>
                        </div>
                        <h2 style={{ fontSize: '1.2rem', fontFamily: 'Playfair Display, Georgia, serif', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>{prediction.details?.label}</h2>
                        <p style={{ fontSize: '0.72rem', color: '#a1a1aa', lineHeight: 1.6 }}>{prediction.details?.summary}</p>
                        <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem' }}>
                          <span style={{ color: '#71717a' }}>Prediction Confidence</span>
                          <span style={{ fontWeight: 800, color: '#fff' }}>{prediction.confidence}%</span>
                        </div>
                      </div>

                      <div style={s.card}>
                        <h3 style={{ fontSize: '0.72rem', fontWeight: 700, color: '#fff', marginBottom: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
                          <span>ML Probability Matrix</span>
                          <span style={{ fontSize: '0.6rem', fontWeight: 400, color: '#71717a' }}>Softmax Ensemble</span>
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                          {Object.entries(prediction.probabilities).map(([k, v]) => {
                            const sel = k === prediction.predictedState;
                            return (
                              <div key={k}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', marginBottom: '0.25rem' }}>
                                  <span style={{ color: sel ? '#fff' : '#71717a', fontWeight: sel ? 700 : 400 }}>{k.replace('_', ' ')}</span>
                                  <span style={{ color: sel ? '#ff6038' : '#71717a', fontWeight: sel ? 700 : 400 }}>{v}%</span>
                                </div>
                                <div style={{ width: '100%', height: 5, borderRadius: 99, background: '#27272a', overflow: 'hidden' }}>
                                  <div style={{ height: '100%', background: sel ? '#ff6038' : '#3f3f46', width: `${v}%`, transition: 'width 0.5s ease' }} />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {prediction.drivers?.length > 0 && (
                        <div style={s.card}>
                          <h3 style={{ fontSize: '0.72rem', fontWeight: 700, color: '#fff', marginBottom: '0.75rem' }}>Key Risk Factors (ML Explainability)</h3>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {prediction.drivers.map((d) => (
                              <div key={d.name} style={{ padding: '0.6rem 0.75rem', borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem' }}>
                                <span style={{ color: '#fff', fontWeight: 500 }}>{d.name}</span>
                                <span style={{ fontSize: '0.6rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: 20, background: 'rgba(239,68,68,0.12)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}>{d.impact} Impact</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div>
                        <h3 style={{ fontSize: '0.65rem', fontWeight: 800, color: '#e4e4e7', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.6rem', padding: '0 0.25rem' }}>Suggested Help for You</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                          {prediction.details?.recommendations?.map((rec) => (
                            <div key={rec.title} style={{ ...s.cardSm, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <div style={{ flex: 1, paddingRight: '0.75rem' }}>
                                <h4 style={{ fontSize: '0.72rem', fontWeight: 700, color: '#fff' }}>{rec.title}</h4>
                                <p style={{ fontSize: '0.65rem', color: '#71717a', marginTop: 3 }}>{rec.desc}</p>
                              </div>
                              {rec.toolId ? (
                                <button onClick={() => setActiveTool(rec.toolId)} style={{ padding: '0.45rem 0.8rem', borderRadius: 10, background: '#ff6038', color: '#fff', fontSize: '0.65rem', fontWeight: 700, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>Open Tool</button>
                              ) : rec.type === 'crisis' ? (
                                <button onClick={() => setShowCrisisModal(true)} style={{ padding: '0.45rem 0.8rem', borderRadius: 10, background: '#dc2626', color: '#fff', fontSize: '0.65rem', fontWeight: 700, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>Get Care</button>
                              ) : (
                                <span style={{ fontSize: '0.6rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: 20, background: 'rgba(34,197,94,0.12)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.2)', whiteSpace: 'nowrap' }}>Recommended</span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{ ...s.card, textAlign: 'center', paddingTop: '2rem', paddingBottom: '2rem' }}>
                        <Brain style={{ width: 40, height: 40, color: '#ff6038', margin: '0 auto 0.75rem' }} />
                        <h2 style={{ fontSize: '1.1rem', fontFamily: 'Playfair Display, Georgia, serif', fontWeight: 700, color: '#fff' }}>Machine Learning Diagnostic Core</h2>
                        <p style={{ fontSize: '0.72rem', color: '#a1a1aa', marginTop: '0.5rem', lineHeight: 1.6, maxWidth: 260, margin: '0.5rem auto 0' }}>
                          Our Multi-Class Ensemble model predicts student mental health across 6 states. Choose a sample scenario or run a complete check-in:
                        </p>
                      </div>
                      <div>
                        <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#e4e4e7', display: 'block', marginBottom: '0.5rem', padding: '0 0.25rem' }}>Test Live ML Scenario Models:</span>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                          {[
                            { label: 'High Stress & Exam Strain', sub: 'Workload 9/10, Sleep Deprivation 3/10', color: '#ff6038', input: { workloadStrain: 9, sleepQuality: 3, isolationScore: 5, burnoutScore: 8, durationDays: 14, nlpText: "I'm overwhelmed by exam deadlines and sleep deprived" } },
                            { label: 'Burnout & Dropout Intent Risk', sub: 'Burnout 10/10, Dropout text detected', color: '#c084fc', input: { workloadStrain: 8, sleepQuality: 2, isolationScore: 9, burnoutScore: 10, durationDays: 30, nlpText: "I want to drop out of university and give up on everything" } },
                          ].map((sc) => (
                            <button key={sc.label} onClick={() => runMLPrediction(sc.input)} style={{ ...s.card, display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'left', cursor: 'pointer', marginBottom: 0 }}>
                              <div>
                                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: sc.color }}>{sc.label}</div>
                                <div style={{ fontSize: '0.65rem', color: '#71717a', marginTop: 3 }}>{sc.sub}</div>
                              </div>
                              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: sc.color, whiteSpace: 'nowrap' }}>Run →</span>
                            </button>
                          ))}
                        </div>
                      </div>
                      <button onClick={handleStartAssessment} className="btn-primary-pill">
                        <Brain style={{ width: 18, height: 18 }} /><span>Start Full 5-Step Check-in</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* ANALYTICS TAB */}
              {activeTab === 'analytics' && <AnalyticsDashboard currentPrediction={prediction} />}
            </div>

            {/* ── VOICE AI PULSE BOTTOM SHEET ── */}
            {showVoiceAI && (
              <div style={{ position: 'absolute', inset: 0, zIndex: 60, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'flex-end' }}>
                <div style={{ width: '100%', background: '#1c1c1e', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: '1.5rem 1.5rem max(1.5rem, env(safe-area-inset-bottom))', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', fontFamily: 'Playfair Display, Georgia, serif' }}>Aura Voice AI</h3>
                      <p style={{ fontSize: '0.7rem', color: '#71717a', marginTop: 3 }}>Speak naturally — I'm here to listen</p>
                    </div>
                    <button onClick={() => { setShowVoiceAI(false); if (isListening) { voiceService.stopListening(); setIsListening(false); } }} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.07)', border: 'none', color: '#a1a1aa', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <X style={{ width: 18, height: 18 }} />
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem', padding: '0.5rem 0 1rem' }}>
                    <button onClick={handleToggleVoice} style={{ width: 72, height: 72, borderRadius: '50%', background: isListening ? 'linear-gradient(135deg, #dc2626, #ef4444)' : 'linear-gradient(135deg, #ff6038, #ff8533)', border: `3px solid ${isListening ? 'rgba(239,68,68,0.35)' : 'rgba(255,96,56,0.35)'}`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: isListening ? '0 0 0 10px rgba(239,68,68,0.12)' : '0 0 0 10px rgba(255,96,56,0.12)' }}>
                      {isListening ? <MicOff style={{ width: 28, height: 28 }} /> : <Mic style={{ width: 28, height: 28 }} />}
                    </button>
                    <span style={{ fontSize: '0.8rem', color: isListening ? '#f87171' : '#a1a1aa', fontWeight: 600 }}>
                      {isListening ? 'Tap to stop listening...' : 'Tap mic to speak with Aura AI'}
                    </span>
                    {answers.ventText && (
                      <div style={{ width: '100%', padding: '0.85rem', borderRadius: 14, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <p style={{ fontSize: '0.75rem', color: '#e4e4e7', lineHeight: 1.5 }}>{answers.ventText}</p>
                      </div>
                    )}
                    <button onClick={() => { setShowVoiceAI(false); handleStartAssessment(); }} className="btn-primary-pill">
                      <Brain style={{ width: 18, height: 18 }} /><span>Start Full Assessment</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── PROFILE SETTINGS BOTTOM SHEET ── */}
            {showSettingsModal && (
              <div style={{ position: 'absolute', inset: 0, zIndex: 70, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'flex-end' }}
                onClick={(e) => { if (e.target === e.currentTarget) setShowSettingsModal(false); }}>
                <div style={{ width: '100%', maxHeight: '88%', background: '#1c1c1e', borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'hidden', display: 'flex', flexDirection: 'column', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', padding: '0.75rem 0 0.25rem' }}>
                    <div style={{ width: 40, height: 4, borderRadius: 99, background: 'rgba(255,255,255,0.2)' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 1.5rem 0.75rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff', fontFamily: 'Playfair Display, Georgia, serif' }}>Profile & Voice Settings</h3>
                      <p style={{ fontSize: '0.65rem', color: '#71717a', marginTop: 3 }}>Customize your AI assistant and profile</p>
                    </div>
                    <button onClick={() => setShowSettingsModal(false)} style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,0.07)', border: 'none', color: '#a1a1aa', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <X style={{ width: 16, height: 16 }} />
                    </button>
                  </div>
                  <div style={{ flex: 1, overflowY: 'auto', padding: '0 1.5rem 1.5rem' }}>
                    <ProfileSettings
                      userProfile={userProfile}
                      onClose={() => setShowSettingsModal(false)}
                      onUpdateProfile={(updated) => setUserProfile((prev) => ({ ...prev, ...updated }))}
                      embedded={true}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* FIXED BOTTOM NAV */}
            <nav className="fixed-native-bottom-nav">
              <button onClick={() => setActiveTab('home')} className={`bottom-nav-item ${activeTab === 'home' ? 'active' : ''}`}>
                <Home style={{ width: 20, height: 20 }} />
                <span>Home</span>
              </button>
              <button onClick={handleStartAssessment} className={`bottom-nav-item ${activeTab === 'assessment' ? 'active' : ''}`}>
                <Brain style={{ width: 20, height: 20 }} />
                <span>Check-in</span>
              </button>
              {/* Center FAB — Opens Voice AI (different from Check-in) */}
              <button onClick={() => setShowVoiceAI(true)} className="center-nav-fab" title="Open Aura Voice AI">
                <Mic style={{ width: 20, height: 20 }} />
                <span>Pulse</span>
              </button>
              <button onClick={() => setActiveTab('results')} className={`bottom-nav-item ${activeTab === 'results' ? 'active' : ''}`}>
                <Activity style={{ width: 20, height: 20 }} />
                <span>ML State</span>
              </button>
              <button onClick={() => setActiveTab('analytics')} className={`bottom-nav-item ${activeTab === 'analytics' ? 'active' : ''}`}>
                <BarChart2 style={{ width: 20, height: 20 }} />
                <span>Trends</span>
              </button>
            </nav>
          </div>
        )}

      </div>

      {/* Tool modals */}
      {activeTool === 'breathing' && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(2,6,23,0.85)', backdropFilter: 'blur(10px)' }}>
          <div style={{ width: '100%', maxWidth: 420, height: '100%', overflow: 'hidden' }}>
            <BreathingExercise onClose={() => setActiveTool(null)} />
          </div>
        </div>
      )}
      {activeTool === 'emailGen' && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(2,6,23,0.85)', backdropFilter: 'blur(10px)' }}>
          <div style={{ width: '100%', maxWidth: 420, height: '100%', overflow: 'hidden' }}>
            <EmailGenerator mentalState={prediction?.predictedState || 'STRESSED'} onClose={() => setActiveTool(null)} />
          </div>
        </div>
      )}
      {activeTool === 'grounding' && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(2,6,23,0.85)', backdropFilter: 'blur(10px)' }}>
          <div style={{ width: '100%', maxWidth: 420, height: '100%', overflow: 'hidden' }}>
            <GroundingExercise onClose={() => setActiveTool(null)} />
          </div>
        </div>
      )}
      {showCrisisModal && (
        <CrisisModal mentalState={prediction?.predictedState || 'BREAKDOWN'} onClose={() => setShowCrisisModal(false)} onOpenTool={(toolId) => setActiveTool(toolId)} />
      )}
    </div>
  );
}
