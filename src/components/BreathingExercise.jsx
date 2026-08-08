import React, { useState, useEffect } from 'react';
import { Play, Pause, RefreshCw, X, Heart, Sparkles } from 'lucide-react';

export default function BreathingExercise({ onClose }) {
  const [phase, setPhase] = useState('Inhale'); // Inhale, Hold, Exhale
  const [seconds, setSeconds] = useState(4);
  const [isRunning, setIsRunning] = useState(false);
  const [completedCycles, setCompletedCycles] = useState(0);

  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => {
          if (prev > 1) return prev - 1;

          // Transition phase
          if (phase === 'Inhale') {
            setPhase('Hold');
            return 7;
          } else if (phase === 'Hold') {
            setPhase('Exhale');
            return 8;
          } else {
            setPhase('Inhale');
            setCompletedCycles((c) => c + 1);
            return 4;
          }
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isRunning, phase]);

  const handleToggle = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setPhase('Inhale');
    setSeconds(4);
    setCompletedCycles(0);
  };

  return (
    <div className="flex flex-col h-full justify-between p-6 bg-slate-950/95 text-slate-100 backdrop-blur-xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-indigo-600/20 blur-3xl rounded-full pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center z-10">
        <div>
          <h2 className="text-xl font-bold font-heading text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            4-7-8 Cortisol Reset
          </h2>
          <p className="text-xs text-slate-400">Scientifically proven to calm acute anxiety</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Central Visual Circle */}
      <div className="my-auto flex flex-col items-center justify-center relative z-10 py-8">
        <div className="relative flex items-center justify-center w-64 h-64">
          {/* Pulsing Outer Rings */}
          <div
            className={`absolute inset-0 rounded-full border-2 border-indigo-500/30 transition-transform duration-1000 ${
              isRunning && phase === 'Inhale'
                ? 'scale-125 border-indigo-400 bg-indigo-500/10 shadow-[0_0_50px_rgba(99,102,241,0.4)]'
                : isRunning && phase === 'Hold'
                ? 'scale-125 border-purple-400 bg-purple-500/15 shadow-[0_0_60px_rgba(168,85,247,0.5)]'
                : 'scale-100 border-slate-700'
            }`}
          />

          <div
            className={`w-44 h-44 rounded-full flex flex-col items-center justify-center transition-all duration-700 glass-panel-glow ${
              phase === 'Inhale'
                ? 'scale-110 border-indigo-400 text-indigo-200'
                : phase === 'Hold'
                ? 'scale-110 border-purple-400 text-purple-200'
                : 'scale-90 border-cyan-400 text-cyan-200'
            }`}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300 opacity-80">
              {phase}
            </span>
            <span className="text-5xl font-extrabold font-heading my-1">{seconds}</span>
            <span className="text-[10px] text-slate-400">seconds</span>
          </div>
        </div>

        {/* Phase Guidance text */}
        <p className="text-sm font-medium text-slate-300 mt-6 text-center max-w-xs">
          {phase === 'Inhale' && 'Breathe in slowly through your nose...'}
          {phase === 'Hold' && 'Hold your breath softly...'}
          {phase === 'Exhale' && 'Release slowly through parted lips with a gentle WHOOSH sound...'}
        </p>

        {completedCycles > 0 && (
          <div className="mt-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
            <Heart className="w-3.5 h-3.5 fill-emerald-300" />
            {completedCycles} {completedCycles === 1 ? 'Cycle' : 'Cycles'} Completed
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 z-10 pt-2 pb-4">
        <button
          onClick={handleReset}
          className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-all"
          title="Reset Timer"
        >
          <RefreshCw className="w-5 h-5" />
        </button>

        <button
          onClick={handleToggle}
          className={`flex-1 py-4 px-6 rounded-2xl font-bold font-heading flex items-center justify-center gap-2 transition-all shadow-lg ${
            isRunning
              ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-900/40'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-900/40'
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="w-5 h-5 fill-current" /> Pause Exercise
            </>
          ) : (
            <>
              <Play className="w-5 h-5 fill-current" /> Begin Reset
            </>
          )}
        </button>
      </div>
    </div>
  );
}
