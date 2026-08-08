/**
 * Voice & Speech Interaction Service for React Native / Web Dual Architecture
 * Handles Text-to-Speech (TTS) synthesis, Speech Recognition (STT), and Visualizer Audio Level callbacks.
 */

class VoiceService {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.recognition = null;
    this.isListening = false;
    this.isSpeaking = false;
    this.onTranscriptCallback = null;
    this.onSpeechEndCallback = null;
    this.onAudioLevelCallback = null;
    this.audioAnimationTimer = null;

    this.initRecognition();
  }

  initRecognition() {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        if (this.onTranscriptCallback) {
          this.onTranscriptCallback(transcript);
        }
      };

      this.recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        this.stopListening();
      };

      this.recognition.onend = () => {
        if (this.isListening) {
          // Restart if still intended to be listening
          try {
            this.recognition.start();
          } catch (e) {
            this.isListening = false;
          }
        }
      };
    }
  }

  /**
   * Speak text out loud using browser/native TTS synthesizer
   */
  speak(text, onEnd) {
    if (!this.synth) {
      if (onEnd) onEnd();
      return;
    }

    this.stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95; // Calm, thoughtful pace for university students
    utterance.pitch = 1.0;

    // Pick soothing voice if available
    const voices = this.synth.getVoices();
    const soothingVoice = voices.find(v => v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Natural') || v.lang.startsWith('en'));
    if (soothingVoice) {
      utterance.voice = soothingVoice;
    }

    this.isSpeaking = true;
    this.startSimulatedAudioLevels(true);

    utterance.onend = () => {
      this.isSpeaking = false;
      this.stopSimulatedAudioLevels();
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      this.isSpeaking = false;
      this.stopSimulatedAudioLevels();
      if (onEnd) onEnd();
    };

    this.synth.speak(utterance);
  }

  stopSpeaking() {
    if (this.synth && this.synth.speaking) {
      this.synth.cancel();
    }
    this.isSpeaking = false;
    this.stopSimulatedAudioLevels();
  }

  /**
   * Start listening to student's voice input
   */
  startListening(onTranscript, onEnd) {
    this.stopSpeaking();
    this.onTranscriptCallback = onTranscript;
    this.onSpeechEndCallback = onEnd;

    if (this.recognition) {
      try {
        this.isListening = true;
        this.recognition.start();
        this.startSimulatedAudioLevels(false);
      } catch (e) {
        console.warn('Recognition start failed:', e);
        this.isListening = false;
      }
    } else {
      console.warn('SpeechRecognition API not available in browser/environment');
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      this.isListening = false;
      try {
        this.recognition.stop();
      } catch (e) {}
    }
    this.stopSimulatedAudioLevels();
    if (this.onSpeechEndCallback) {
      this.onSpeechEndCallback();
    }
  }

  /**
   * Audio Waveform level generator for dynamic Canvas visualizer
   */
  setAudioLevelListener(callback) {
    this.onAudioLevelCallback = callback;
  }

  startSimulatedAudioLevels(isAI) {
    this.stopSimulatedAudioLevels();
    this.audioAnimationTimer = setInterval(() => {
      if (this.onAudioLevelCallback) {
        // Generate dynamic frequency spectrum bars
        const bars = 16;
        const levels = [];
        for (let i = 0; i < bars; i++) {
          const base = isAI ? Math.sin(Date.now() / 150 + i) * 0.4 + 0.5 : Math.random() * 0.7 + 0.2;
          levels.push(Math.max(0.1, Math.min(1.0, base)));
        }
        this.onAudioLevelCallback(levels);
      }
    }, 80);
  }

  stopSimulatedAudioLevels() {
    if (this.audioAnimationTimer) {
      clearInterval(this.audioAnimationTimer);
      this.audioAnimationTimer = null;
    }
    if (this.onAudioLevelCallback) {
      this.onAudioLevelCallback(new Array(16).fill(0.1));
    }
  }
}

export const voiceService = new VoiceService();
