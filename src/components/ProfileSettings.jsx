import React, { useState, useEffect } from 'react';
import { User, Volume2, Sliders, ShieldCheck, X, Check, Mic, School, Sparkles } from 'lucide-react';
import { voiceService } from '../services/voiceService.js';

export default function ProfileSettings({ onClose, userProfile, onUpdateProfile, embedded = false }) {
  const [studentName, setStudentName] = useState(userProfile?.name || 'Alex Johnson');
  const [university, setUniversity] = useState(userProfile?.university || 'GIMPA University');
  const [major, setMajor] = useState(userProfile?.major || 'Computer Science & Tech');
  const [voiceSpeed, setVoiceSpeed] = useState(userProfile?.voiceSpeed || 0.95);
  const [selectedVoice, setSelectedVoice] = useState(userProfile?.selectedVoice || 'default');
  const [privacyMode, setPrivacyMode] = useState(userProfile?.privacyMode ?? true);
  const [availableVoices, setAvailableVoices] = useState([]);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        setAvailableVoices(voices);
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const handleTestVoice = () => {
    voiceService.speak("Hello! I am Aura, your university mental health AI assistant. I'm here to support your studies.");
  };

  const handleSave = () => {
    const updated = {
      name: studentName,
      university,
      major,
      voiceSpeed,
      selectedVoice,
      privacyMode
    };
    onUpdateProfile(updated);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  // When embedded inside App.jsx bottom sheet, skip the fixed overlay and inner wrapper
  const content = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* AI Voice Section */}
      <div style={{ padding: '1rem', borderRadius: 18, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Mic style={{ width: 14, height: 14, color: '#ff6038' }} /> AI Assistant Voice
          </span>
          <button onClick={handleTestVoice} style={{ padding: '0.3rem 0.75rem', borderRadius: 10, background: 'rgba(255,96,56,0.15)', color: '#ff6038', fontWeight: 700, fontSize: '0.65rem', border: '1px solid rgba(255,96,56,0.25)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Volume2 style={{ width: 12, height: 12 }} /> Test Voice
          </button>
        </div>
        <label style={{ fontSize: '0.65rem', color: '#71717a', fontWeight: 600, display: 'block', marginBottom: '0.4rem' }}>Select Soothing Voice Model</label>
        <select value={selectedVoice} onChange={(e) => setSelectedVoice(e.target.value)}
          style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: 12, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff', fontSize: '0.75rem', fontWeight: 600, outline: 'none', fontFamily: 'inherit', marginBottom: '0.75rem' }}>
          <option value="default">Aura Calm Soothing (Recommended)</option>
          {availableVoices.map((v) => (
            <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
          ))}
        </select>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: '#71717a', fontWeight: 600, marginBottom: '0.4rem' }}>
          <span>Speaking Rate / Speed</span>
          <span style={{ color: '#ff6038', fontWeight: 700 }}>{voiceSpeed}x</span>
        </div>
        <input type="range" min="0.7" max="1.3" step="0.05" value={voiceSpeed} onChange={(e) => setVoiceSpeed(Number(e.target.value))}
          style={{ width: '100%', accentColor: '#ff6038', cursor: 'pointer', display: 'block', marginBottom: '0.35rem' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.6rem', color: '#52525b' }}>
          <span>0.7x (Slow)</span><span>1.0x (Normal)</span><span>1.3x (Fast)</span>
        </div>
      </div>

      {/* Profile Section */}
      <div style={{ padding: '1rem', borderRadius: 18, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: 6 }}>
          <User style={{ width: 14, height: 14, color: '#ff6038' }} /> University Profile Details
        </span>
        {[
          { label: 'Your Name / Nickname', value: studentName, onChange: setStudentName, placeholder: 'e.g. Alexander' },
          { label: 'University / Campus', value: university, onChange: setUniversity, placeholder: 'e.g. GIMPA University' },
          { label: 'Academic Major', value: major, onChange: setMajor, placeholder: 'e.g. Computer Science' },
        ].map((f) => (
          <div key={f.label}>
            <label style={{ fontSize: '0.65rem', color: '#71717a', fontWeight: 600, display: 'block', marginBottom: '0.35rem' }}>{f.label}</label>
            <input type="text" value={f.value} onChange={(e) => f.onChange(e.target.value)} placeholder={f.placeholder}
              style={{ width: '100%', padding: '0.7rem 0.9rem', borderRadius: 12, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff', fontSize: '0.8rem', outline: 'none', fontFamily: 'inherit' }} />
          </div>
        ))}
      </div>

      {/* Privacy */}
      <div style={{ padding: '0.85rem 1rem', borderRadius: 18, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <ShieldCheck style={{ width: 18, height: 18, color: '#4ade80' }} />
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>Zero-Log Privacy Mode</div>
            <div style={{ fontSize: '0.6rem', color: '#71717a', marginTop: 2 }}>Execute ML models client-side only</div>
          </div>
        </div>
        <button onClick={() => setPrivacyMode(!privacyMode)}
          style={{ width: 44, height: 24, borderRadius: 99, padding: 2, background: privacyMode ? '#22c55e' : '#3f3f46', border: 'none', cursor: 'pointer', transition: 'background 0.2s ease', flexShrink: 0 }}>
          <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#fff', transform: privacyMode ? 'translateX(20px)' : 'translateX(0)', transition: 'transform 0.2s ease' }} />
        </button>
      </div>

      {/* Save/Cancel */}
      <div style={{ display: 'flex', gap: '0.6rem', paddingTop: '0.5rem' }}>
        <button onClick={onClose} style={{ flex: 1, padding: '0.75rem', borderRadius: 14, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: '#a1a1aa', fontWeight: 700, fontSize: '0.75rem', cursor: 'pointer', fontFamily: 'inherit' }}>
          Cancel
        </button>
        <button onClick={handleSave} style={{ flex: 1, padding: '0.75rem', borderRadius: 14, background: '#ff6038', border: 'none', color: '#fff', fontWeight: 700, fontSize: '0.75rem', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          {savedSuccess ? (<><Check style={{ width: 14, height: 14 }} /> Saved!</>) : 'Save Profile Settings'}
        </button>
      </div>
    </div>
  );

  if (embedded) return content;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-md bg-[#f5f0e8] border border-[#dcd4c8] rounded-3xl p-6 text-[#2b2823] shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-[#e2d8c9] z-10">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-orange-500/10 text-orange-600 border border-orange-500/20">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif-title text-[#2b2823]">Profile & Voice Settings</h2>
              <p className="text-[11px] text-[#6e675d]">Customize your AI assistant voice and student profile</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-white border border-[#d4c9b9] text-[#2b2823] hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 text-xs z-10">
          <div className="p-4 rounded-2xl warm-card border border-[#dcd4c8] space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-bold text-xs text-[#2b2823] flex items-center gap-1.5 font-heading">
                <Mic className="w-4 h-4 text-orange-600" /> AI Assistant Voice Setup
              </span>
              <button onClick={handleTestVoice} className="px-2.5 py-1 rounded-xl bg-orange-500/10 text-orange-600 font-bold border border-orange-500/20 flex items-center gap-1 hover:bg-orange-500/20">
                <Volume2 className="w-3.5 h-3.5" /> Test Voice
              </button>
            </div>
            <div>
              <label className="block text-[#6e675d] font-semibold mb-1">Select Soothing Voice Model</label>
              <select value={selectedVoice} onChange={(e) => setSelectedVoice(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-white border border-[#d4c9b9] text-xs font-semibold text-[#2b2823] focus:outline-none focus:border-orange-500">
                <option value="default">Aura Calm Soothing (Recommended)</option>
                {availableVoices.map((v) => (
                  <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
                ))}
              </select>
            </div>
            <div>
              <div className="flex justify-between text-[#6e675d] font-semibold mb-1">
                <span>Speaking Rate / Speed</span>
                <span className="text-orange-600 font-bold">{voiceSpeed}x</span>
              </div>
              <input type="range" min="0.7" max="1.3" step="0.05" value={voiceSpeed} onChange={(e) => setVoiceSpeed(Number(e.target.value))}
                className="w-full accent-[#ff6038] h-2 bg-[#e8e1d5] rounded-lg cursor-pointer" />
              <div className="flex justify-between text-[10px] text-[#787168] mt-1">
                <span>0.7x (Slow & Calm)</span><span>1.0x (Normal)</span><span>1.3x (Fast)</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl warm-card border border-[#dcd4c8] space-y-3">
            <span className="font-bold text-xs text-[#2b2823] flex items-center gap-1.5 font-heading">
              <User className="w-4 h-4 text-orange-600" /> University Profile Details
            </span>
            {[
              { label: 'Your Name / Nickname', value: studentName, onChange: setStudentName, placeholder: 'e.g. Alex Johnson' },
              { label: 'University / Campus', value: university, onChange: setUniversity, placeholder: 'e.g. GIMPA University' },
              { label: 'Academic Major', value: major, onChange: setMajor, placeholder: 'e.g. Computer Science' },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-[#6e675d] font-semibold mb-1">{f.label}</label>
                <input type="text" value={f.value} onChange={(e) => f.onChange(e.target.value)} placeholder={f.placeholder} className="warm-pill-input" />
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl warm-card border border-[#dcd4c8] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <div>
                <div className="font-bold text-xs text-[#2b2823]">Zero-Log Privacy Mode</div>
                <div className="text-[10px] text-[#6e675d]">Execute ML models client-side only</div>
              </div>
            </div>
            <button onClick={() => setPrivacyMode(!privacyMode)}
              className={`w-12 h-6 rounded-full p-0.5 transition-colors ${privacyMode ? 'bg-emerald-600' : 'bg-slate-300'}`}>
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${privacyMode ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-[#e2d8c9] z-10 flex gap-2">
          <button onClick={onClose} className="py-3 px-4 rounded-2xl bg-white border border-[#d4c9b9] text-[#2b2823] font-bold text-xs flex-1">Cancel</button>
          <button onClick={handleSave} className="btn-orange-pill flex-1 py-3">
            {savedSuccess ? (<><Check className="w-4 h-4 text-white" /> Saved!</>) : 'Save Profile Settings'}
          </button>
        </div>
      </div>
    </div>
  );
}

