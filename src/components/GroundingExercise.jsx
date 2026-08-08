import React, { useState } from 'react';
import { Eye, Ear, Hand, Sparkles, CheckCircle2, ChevronRight, X, RotateCcw } from 'lucide-react';

const STEPS = [
  {
    step: 5,
    title: '5 Things You Can SEE',
    icon: Eye,
    color: 'text-cyan-400',
    borderColor: 'border-cyan-500/40',
    bgColor: 'bg-cyan-500/10',
    prompt: 'Look around your room or study desk. Name 5 distinct objects out loud (e.g., your laptop screen, a water bottle, a blue pen).'
  },
  {
    step: 4,
    title: '4 Things You Can TOUCH',
    icon: Hand,
    color: 'text-indigo-400',
    borderColor: 'border-indigo-500/40',
    bgColor: 'bg-indigo-500/10',
    prompt: 'Feel the texture of 4 items near you (e.g., your desk surface, the fabric of your sweater, your phone back, your feet on the floor).'
  },
  {
    step: 3,
    title: '3 Things You Can HEAR',
    icon: Ear,
    color: 'text-purple-400',
    borderColor: 'border-purple-500/40',
    bgColor: 'bg-purple-500/10',
    prompt: 'Listen closely to ambient sounds. Identify 3 distinct noises (e.g., a fan humming, distant footsteps, outdoor birds or traffic).'
  },
  {
    step: 2,
    title: '2 Things You Can SMELL',
    icon: Sparkles,
    color: 'text-amber-400',
    borderColor: 'border-amber-500/40',
    bgColor: 'bg-amber-500/10',
    prompt: 'Notice 2 subtle scents around you (e.g., coffee, fresh air, wood desk, or take a deep scent of your sleeves).'
  },
  {
    step: 1,
    title: '1 Thing You Can TASTE',
    icon: CheckCircle2,
    color: 'text-emerald-400',
    borderColor: 'border-emerald-500/40',
    bgColor: 'bg-emerald-500/10',
    prompt: 'Focus on 1 taste in your mouth right now (e.g., mint gum, water, lingering coffee, or take a refreshing sip of cold water).'
  }
];

export default function GroundingExercise({ onClose }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const currentStep = STEPS[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setCurrentStepIndex(0);
  };

  return (
    <div className="flex flex-col h-full justify-between p-6 bg-slate-950/95 text-slate-100 backdrop-blur-xl relative overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center z-10 mb-2">
        <div>
          <h2 className="text-lg font-bold font-heading text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            5-4-3-2-1 Sensory Grounding
          </h2>
          <p className="text-xs text-slate-400">Pull your mind back to the present moment</p>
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

      {/* Progress Dots */}
      <div className="flex justify-center gap-2 my-2 z-10">
        {STEPS.map((s, idx) => (
          <div
            key={s.step}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentStepIndex
                ? 'w-8 bg-cyan-400'
                : idx < currentStepIndex
                ? 'w-3 bg-indigo-500'
                : 'w-3 bg-slate-800'
            }`}
          />
        ))}
      </div>

      {/* Step Card */}
      <div className="my-auto z-10">
        <div
          className={`p-6 rounded-3xl border transition-all duration-500 glass-panel ${currentStep.borderColor} ${currentStep.bgColor}`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-3 rounded-2xl bg-slate-900/80 ${currentStep.color}`}>
              <currentStep.icon className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                Step {currentStepIndex + 1} of 5
              </span>
              <h3 className={`text-xl font-bold font-heading ${currentStep.color}`}>
                {currentStep.title}
              </h3>
            </div>
          </div>

          <p className="text-sm text-slate-200 leading-relaxed font-medium">
            {currentStep.prompt}
          </p>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="flex gap-3 z-10 pt-4">
        {currentStepIndex > 0 && (
          <button
            onClick={handleRestart}
            className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white"
            title="Restart Exercise"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        )}

        {currentStepIndex < STEPS.length - 1 ? (
          <button
            onClick={handleNext}
            className="flex-1 py-3.5 px-6 rounded-2xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold font-heading flex items-center justify-center gap-2 shadow-lg shadow-cyan-950/50 transition-all"
          >
            I've Done This <ChevronRight className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={onClose}
            className="flex-1 py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold font-heading flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition-all"
          >
            <CheckCircle2 className="w-5 h-5" /> Grounding Complete
          </button>
        )}
      </div>
    </div>
  );
}
