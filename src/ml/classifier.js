/**
 * Machine Learning Mental Health State Classifier for University Students (Ages 18-35)
 * Predicts 6 core mental states based on multi-dimensional assessment vectors + NLP Sentiment Analysis.
 */

// Key NLP trigger dictionaries
const KEYWORD_WEIGHTS = {
  quit: { QUIT_RISK: 3.5, BREAKDOWN: 1.5, DEPRESSED: 1.0 },
  'drop out': { QUIT_RISK: 4.0, BREAKDOWN: 2.0 },
  'giving up': { QUIT_RISK: 3.0, DEPRESSED: 2.5 },
  breakdown: { BREAKDOWN: 4.5, STRESSED: 1.5 },
  crying: { BREAKDOWN: 2.5, DEPRESSED: 2.0 },
  overwhelmed: { STRESSED: 2.5, BREAKDOWN: 2.0, FRUSTRATED: 1.5 },
  failing: { STRESSED: 2.0, FRUSTRATED: 2.0, QUIT_RISK: 2.0 },
  frustrated: { FRUSTRATED: 4.0 },
  hate: { FRUSTRATED: 2.5, QUIT_RISK: 1.5 },
  unfair: { FRUSTRATED: 3.0 },
  hopeless: { DEPRESSED: 3.5, BREAKDOWN: 2.0 },
  worthless: { DEPRESSED: 4.0, BREAKDOWN: 2.0 },
  exhausted: { STRESSED: 2.0, DEPRESSED: 2.0, QUIT_RISK: 1.5 },
  lonely: { DEPRESSED: 3.0, BREAKDOWN: 1.0 },
  panicking: { BREAKDOWN: 4.0, STRESSED: 2.0 },
  normal: { BALANCED: 2.0 },
  good: { BALANCED: 3.0 },
  managing: { BALANCED: 2.5 },
  great: { BALANCED: 4.0 }
};

/**
 * Natural Language Sentiment Analysis helper
 * Extracts sentiment polarity (-1.0 to +1.0) and key risk words from student responses
 */
export function analyzeSentimentAndKeywords(text = '') {
  if (!text || typeof text !== 'string') {
    return { polarity: 0, subjectivity: 0, keywords: [] };
  }

  const lowerText = text.toLowerCase();
  const words = lowerText.replace(/[^\w\s]/gi, '').split(/\s+/);

  const positiveWords = ['good', 'great', 'fine', 'ok', 'okay', 'managing', 'happy', 'excited', 'focused', 'calm', 'hopeful', 'well'];
  const negativeWords = ['bad', 'terrible', 'awful', 'sad', 'stressed', 'tired', 'hate', 'hard', 'stuck', 'alone', 'angry', 'fail', 'failing', 'ruined', 'lost'];
  const intenseWords = ['extremely', 'very', 'totally', 'completely', 'cannot', "can't", 'never', 'always', 'really'];

  let posCount = 0;
  let negCount = 0;
  let intensityFactor = 1.0;

  words.forEach(word => {
    if (positiveWords.includes(word)) posCount++;
    if (negativeWords.includes(word)) negCount++;
    if (intenseWords.includes(word)) intensityFactor += 0.2;
  });

  const totalEvaluated = posCount + negCount;
  let rawPolarity = totalEvaluated === 0 ? 0 : (posCount - negCount) / totalEvaluated;
  rawPolarity = Math.max(-1.0, Math.min(1.0, rawPolarity * intensityFactor));

  // Match keyword triggers
  const matchedKeywords = [];
  Object.keys(KEYWORD_WEIGHTS).forEach(kw => {
    if (lowerText.includes(kw)) {
      matchedKeywords.push(kw);
    }
  });

  return {
    polarity: Number(rawPolarity.toFixed(2)),
    subjectivity: Number(Math.min(1.0, (totalEvaluated / (words.length || 1)) * 1.5).toFixed(2)),
    keywords: matchedKeywords
  };
}

/**
 * Main ML Prediction Algorithm
 * Features vector:
 * - workloadStrain (1-10)
 * - sleepQuality (1-10, lower = worse)
 * - isolationScore (1-10)
 * - burnoutScore (1-10)
 * - durationDays (number)
 * - nlpText (string of student answers/voice transcript)
 */
export function predictMentalHealthState(input) {
  const {
    workloadStrain = 5,
    sleepQuality = 5, // 1-10 (1 is severe insomnia, 10 is great sleep)
    isolationScore = 5,
    burnoutScore = 5,
    durationDays = 7,
    nlpText = ''
  } = input;

  const nlpAnalysis = analyzeSentimentAndKeywords(nlpText);
  const { polarity, keywords } = nlpAnalysis;

  // Raw Score Accumulators
  const scores = {
    STRESSED: 0,
    DEPRESSED: 0,
    FRUSTRATED: 0,
    BREAKDOWN: 0,
    QUIT_RISK: 0,
    BALANCED: 0
  };

  // Feature 1: Workload Strain Impact
  if (workloadStrain >= 8) {
    scores.STRESSED += 4.0;
    scores.FRUSTRATED += 2.5;
    scores.BREAKDOWN += 1.5;
  } else if (workloadStrain >= 6) {
    scores.STRESSED += 2.5;
  } else {
    scores.BALANCED += 2.0;
  }

  // Feature 2: Sleep Disturbances (Sleep quality 1-10)
  const sleepDeprivation = 10 - sleepQuality;
  if (sleepDeprivation >= 7) {
    scores.BREAKDOWN += 3.0;
    scores.DEPRESSED += 2.5;
    scores.STRESSED += 2.0;
  } else if (sleepDeprivation >= 4) {
    scores.STRESSED += 1.5;
    scores.DEPRESSED += 1.0;
  } else {
    scores.BALANCED += 1.5;
  }

  // Feature 3: Isolation Index (1-10)
  if (isolationScore >= 8) {
    scores.DEPRESSED += 4.5;
    scores.QUIT_RISK += 2.5;
    scores.BREAKDOWN += 1.5;
  } else if (isolationScore >= 5) {
    scores.DEPRESSED += 2.0;
  } else {
    scores.BALANCED += 1.5;
  }

  // Feature 4: Burnout & Exhaustion (1-10)
  if (burnoutScore >= 8) {
    scores.QUIT_RISK += 4.5;
    scores.DEPRESSED += 3.0;
    scores.BREAKDOWN += 2.5;
  } else if (burnoutScore >= 6) {
    scores.STRESSED += 2.0;
    scores.QUIT_RISK += 2.0;
  } else {
    scores.BALANCED += 1.5;
  }

  // Feature 5: Chronicity / Duration Days
  if (durationDays >= 21) {
    // Chronic state boosts Depressed and Quit Risk
    scores.DEPRESSED += 2.5;
    scores.QUIT_RISK += 2.5;
  } else if (durationDays <= 3 && (scores.STRESSED > 3 || scores.BREAKDOWN > 3)) {
    // Acute flare-up
    scores.BREAKDOWN += 2.0;
  }

  // Feature 6: Sentiment Polarity
  if (polarity < -0.4) {
    scores.DEPRESSED += 2.5;
    scores.FRUSTRATED += 2.0;
    scores.BREAKDOWN += 1.5;
  } else if (polarity < -0.1) {
    scores.STRESSED += 1.5;
  } else if (polarity > 0.3) {
    scores.BALANCED += 3.5;
  }

  // Feature 7: Keyword Weights
  keywords.forEach(kw => {
    const weights = KEYWORD_WEIGHTS[kw];
    if (weights) {
      Object.keys(weights).forEach(state => {
        scores[state] += weights[state];
      });
    }
  });

  // Softmax / Normalization to generate confidence probabilities (0-100%)
  const expScores = {};
  let sumExp = 0;
  const TEMPERATURE = 2.2; // Smooth probability distribution

  Object.keys(scores).forEach(state => {
    expScores[state] = Math.exp(scores[state] / TEMPERATURE);
    sumExp += expScores[state];
  });

  const probabilities = {};
  Object.keys(expScores).forEach(state => {
    probabilities[state] = Number(((expScores[state] / sumExp) * 100).toFixed(1));
  });

  // Find Top Predicted State
  let topState = 'BALANCED';
  let maxProb = -1;
  Object.keys(probabilities).forEach(state => {
    if (probabilities[state] > maxProb) {
      maxProb = probabilities[state];
      topState = state;
    }
  });

  // Urgency classification
  let urgency = 'Low';
  if (topState === 'BREAKDOWN' || topState === 'QUIT_RISK' || probabilities.BREAKDOWN > 30 || probabilities.QUIT_RISK > 35) {
    urgency = 'CRITICAL_SAFETY_NET';
  } else if (topState === 'DEPRESSED' || topState === 'FRUSTRATED' || probabilities.STRESSED > 40) {
    urgency = 'High';
  } else if (topState === 'STRESSED') {
    urgency = 'Moderate';
  }

  // Feature Importance breakdown for student explainability
  const drivers = [];
  if (workloadStrain >= 7) drivers.push({ name: 'High Academic Workload', impact: 'High', icon: 'BookOpen' });
  if (sleepDeprivation >= 6) drivers.push({ name: 'Sleep Deprivation', impact: 'High', icon: 'Moon' });
  if (isolationScore >= 7) drivers.push({ name: 'Social Isolation', impact: 'High', icon: 'UserX' });
  if (burnoutScore >= 7) drivers.push({ name: 'Emotional Exhaustion', impact: 'Severe', icon: 'ZapOff' });
  if (keywords.includes('quit') || keywords.includes('drop out')) drivers.push({ name: 'Dropout Intention Expressed', impact: 'Critical', icon: 'AlertTriangle' });
  if (keywords.includes('breakdown') || keywords.includes('crying')) drivers.push({ name: 'Acute Overwhelm Indicator', impact: 'Critical', icon: 'Flame' });

  // State-specific tailored metadata & recommended interventions
  const stateDetails = getStateMetaData(topState, urgency);

  return {
    predictedState: topState,
    confidence: maxProb,
    probabilities,
    urgency,
    nlpAnalysis,
    drivers,
    details: stateDetails,
    timestamp: new Date().toISOString()
  };
}

/**
 * Returns rich state metadata, human-computer interaction (HCI) guidance,
 * and evidence-based interventions tailored for university students (18-35).
 */
function getStateMetaData(state, urgency) {
  switch (state) {
    case 'STRESSED':
      return {
        label: 'High Stress & Workload Strain',
        badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
        gradient: 'from-amber-500 to-orange-600',
        summary: 'You are experiencing significant academic pressure and tight deadlines. You are still functional, but your cognitive load is near capacity.',
        hciAdvice: 'Avoid long text walls. Use short micro-tasks, visual study timers, and quick deadline prioritization.',
        recommendations: [
          { title: '4-7-8 Breathing Circle', type: 'tool', toolId: 'breathing', desc: 'Lower cortisol and reset your nervous system in 2 minutes.' },
          { title: 'Academic Extension Draft', type: 'tool', toolId: 'emailGen', desc: 'Auto-generate a polite extension request email to your professor.' },
          { title: 'Pomodoro 25/5 Break Timer', type: 'action', desc: 'Chunk your studying into manageable 25-minute focus intervals.' }
        ]
      };

    case 'FRUSTRATED':
      return {
        label: 'Academic & System Frustration',
        badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
        gradient: 'from-rose-500 to-pink-600',
        summary: 'Technological changes, unclear course assignments, or administrative roadblocks are causing intense irritation and anger.',
        hciAdvice: 'Focus on agency and problem resolution. Provide direct action buttons and external resource links.',
        recommendations: [
          { title: 'Cognitive Reframing Coach', type: 'tool', toolId: 'grounding', desc: 'Separate controllable academic factors from external system issues.' },
          { title: 'Professor / TA Email Draft', type: 'tool', toolId: 'emailGen', desc: 'Formulate a constructive email asking for clarity on assignments.' },
          { title: 'Vent & Voice Box', type: 'action', desc: 'Use voice recording to speak out your thoughts freely without judgment.' }
        ]
      };

    case 'DEPRESSED':
      return {
        label: 'Low Mood & Emotional Exhaustion',
        badgeColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
        gradient: 'from-indigo-600 to-purple-600',
        summary: 'Persistent low energy, feelings of sadness, and disconnection from university activities.',
        hciAdvice: 'Warm, low-contrast UI with soft gentle voice responses. Minimize mandatory choices.',
        recommendations: [
          { title: '5-4-3-2-1 Sensory Grounding', type: 'tool', toolId: 'grounding', desc: 'Reconnect with your physical surroundings to ease numbness.' },
          { title: 'Campus Peer Network', type: 'link', desc: 'Connect anonymously with trained university student peer supporters.' },
          { title: 'Gentle Walk & Sun Check', type: 'action', desc: 'Commit to a 5-minute outdoor walk without academic pressure.' }
        ]
      };

    case 'BREAKDOWN':
      return {
        label: 'Acute Overwhelm / Breakdown Risk',
        badgeColor: 'bg-red-500/30 text-red-300 border-red-500/50 animate-pulse',
        gradient: 'from-red-600 to-rose-700',
        summary: 'You are experiencing an emotional overload or panic state. Continuing study right now is counter-productive; immediate grounding and safety support is key.',
        hciAdvice: 'CRITICAL SAFETY NET. Display high-prominence emergency support buttons and grounding tools immediately.',
        recommendations: [
          { title: 'Immediate 24/7 Crisis Hotline', type: 'crisis', desc: 'Call or text 988 or your Campus Emergency Care team immediately.' },
          { title: 'Emergency Grounding Loop', type: 'tool', toolId: 'breathing', desc: 'Guided slow breathing with visual cues to calm acute panic.' },
          { title: 'Campus Student Care Team', type: 'link', desc: 'Notify student welfare office for emergency academic buffer.' }
        ]
      };

    case 'QUIT_RISK':
      return {
        label: 'Burnout & Dropout Intent Risk',
        badgeColor: 'bg-purple-500/30 text-purple-300 border-purple-500/50',
        gradient: 'from-purple-600 to-indigo-800',
        summary: 'You feel a strong urge to quit university, give up on your courses, or feel total disengagement from your long-term goals.',
        hciAdvice: 'Empathy first. Validate feelings of burnout without shaming. Offer non-judgmental leave-of-absence and academic advisor consultations.',
        recommendations: [
          { title: 'Academic Advisor Consultation', type: 'link', desc: 'Explore gap semester, course drop options, or workload restructuring.' },
          { title: 'University Dean of Students Care', type: 'crisis', desc: 'Speak with campus advocate regarding extenuating circumstance support.' },
          { title: 'Mindset & Values Re-alignment', type: 'tool', toolId: 'grounding', desc: 'Evaluate if you need a short rest pause vs permanent departure.' }
        ]
      };

    case 'BALANCED':
    default:
      return {
        label: 'Balanced & Resilient State',
        badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
        gradient: 'from-emerald-500 to-teal-600',
        summary: 'Your stress levels are manageable and your mental well-being is balanced. Keep maintaining your healthy study habits!',
        hciAdvice: 'Clean summary stats, positive reinforcement, and light habit maintenance.',
        recommendations: [
          { title: 'Wellbeing Streak Log', type: 'action', desc: 'Log your current positive routines to build long-term resilience.' },
          { title: 'Peer Mentorship', type: 'action', desc: 'Share study tips and check in on classmates in your study groups.' }
        ]
      };
  }
}
