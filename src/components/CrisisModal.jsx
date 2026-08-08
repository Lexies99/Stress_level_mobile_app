import React from 'react';
import { ShieldAlert, PhoneCall, MessageSquare, HeartHandshake, X, ExternalLink, Sparkles } from 'lucide-react';

export default function CrisisModal({ mentalState = 'BREAKDOWN', onClose, onOpenTool }) {
  const isQuitRisk = mentalState === 'QUIT_RISK';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md bg-slate-900 border border-red-500/40 rounded-3xl p-6 text-slate-100 shadow-2xl shadow-red-950/60 relative overflow-hidden">
        {/* Glowing Top bar */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-red-500 via-rose-500 to-purple-600" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title & Icon */}
        <div className="flex items-center gap-3 mb-4 pt-1">
          <div className="p-3 rounded-2xl bg-red-500/20 text-red-400 border border-red-500/30">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-red-400">
              Immediate Safety Safeguard
            </span>
            <h2 className="text-xl font-bold font-heading text-white">
              {isQuitRisk ? 'You Don\'t Have to Go Through This Alone' : 'We\'re Here for You Right Now'}
            </h2>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed mb-5">
          {isQuitRisk
            ? 'Feeling burned out or wanting to leave university is a sign that your stress capacity is overloaded. Taking a break or getting guidance is okay.'
            : 'Your answers indicate severe emotional overwhelm or panic. Please know that help is available 24/7, completely free and confidential.'}
        </p>

        {/* Action Hotlines */}
        <div className="space-y-2.5 mb-5">
          <a
            href="tel:988"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold font-heading transition-all shadow-lg shadow-red-950/50 group"
          >
            <div className="flex items-center gap-3">
              <PhoneCall className="w-5 h-5" />
              <div>
                <div className="text-sm">988 Suicide & Crisis Lifeline</div>
                <div className="text-[10px] font-normal text-rose-100 opacity-90">Call or Text 24/7 (Free & Confidential)</div>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 opacity-70 group-hover:opacity-100" />
          </a>

          <a
            href="sms:741741?body=HOME"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-800 hover:bg-slate-750 border border-purple-500/30 text-purple-200 font-semibold text-xs transition-all group"
          >
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-purple-400" />
              <div>
                <div className="text-sm font-bold font-heading text-white">Crisis Text Line</div>
                <div className="text-[10px] text-slate-400">Text HOME to 741741 for 24/7 crisis counseling</div>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white" />
          </a>

          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-750 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <HeartHandshake className="w-5 h-5 text-emerald-400" />
              <div>
                <div className="text-xs font-bold font-heading text-white">Campus 24/7 Care Team</div>
                <div className="text-[10px] text-slate-400">University Counseling & Student Ombudsman</div>
              </div>
            </div>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">
              Active
            </span>
          </div>
        </div>

        {/* Quick Grounding Shortcuts */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">Need immediate calming?</span>
          <button
            onClick={() => {
              onClose();
              if (onOpenTool) onOpenTool('breathing');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/40 text-indigo-200 text-xs font-bold transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Start 4-7-8 Breathing
          </button>
        </div>
      </div>
    </div>
  );
}
