import React, { useState } from 'react';
import { Mail, Copy, Check, Sparkles, X, FileText } from 'lucide-react';

export default function EmailGenerator({ mentalState = 'STRESSED', onClose }) {
  const [courseCode, setCourseCode] = useState('CS 101');
  const [professorName, setProfessorName] = useState('Dr. Smith');
  const [requestedDays, setRequestedDays] = useState('2');
  const [copied, setCopied] = useState(false);

  const getReasonTemplate = () => {
    if (mentalState === 'FRUSTRATED') {
      return `unexpected technical difficulties and platform changes during this week's coursework setup`;
    } else if (mentalState === 'BREAKDOWN' || mentalState === 'DEPRESSED') {
      return `acute medical and health challenges that have significantly impacted my study capacity this week`;
    } else {
      return `an unexpected cumulative strain of coursework and health priorities`;
    }
  };

  const emailDraft = `Subject: Extension Request - ${courseCode} Assignment - [Your Full Name]

Dear Professor ${professorName},

I hope this email finds you well. 

I am writing to respectfully request a brief ${requestedDays}-day extension for the upcoming assignment in ${courseCode}. Due to ${getReasonTemplate()}, I am currently working to ensure I deliver high-quality work that meets the standards of your course.

I have already completed a portion of the material and would deeply appreciate a small amount of additional time until [Insert Target Date, e.g., Friday 5 PM] to complete and review the submission thoroughly.

Thank you very much for your time, understanding, and support.

Warm regards,

[Your Name]
[Student ID Number]
${courseCode} Student`;

  const handleCopy = () => {
    navigator.clipboard.writeText(emailDraft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="flex flex-col h-full justify-between p-6 bg-slate-950/95 text-slate-100 backdrop-blur-xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-10 -right-10 w-60 h-60 bg-purple-600/15 blur-3xl rounded-full pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center z-10 mb-4">
        <div>
          <h2 className="text-lg font-bold font-heading text-white flex items-center gap-2">
            <Mail className="w-5 h-5 text-purple-400" />
            Academic Relief Email Helper
          </h2>
          <p className="text-xs text-slate-400">Generate polite professor extension requests in seconds</p>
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

      {/* Form Fields */}
      <div className="space-y-3 z-10 text-xs">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-slate-400 font-medium mb-1">Course Code / Name</label>
            <input
              type="text"
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 focus:outline-none focus:border-indigo-500"
              placeholder="e.g. ECON 201"
            />
          </div>
          <div>
            <label className="block text-slate-400 font-medium mb-1">Professor Name</label>
            <input
              type="text"
              value={professorName}
              onChange={(e) => setProfessorName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 focus:outline-none focus:border-indigo-500"
              placeholder="e.g. Dr. Johnson"
            />
          </div>
        </div>

        <div>
          <label className="block text-slate-400 font-medium mb-1">Requested Extension (Days)</label>
          <div className="flex gap-2">
            {['1', '2', '3', '5'].map((d) => (
              <button
                key={d}
                onClick={() => setRequestedDays(d)}
                className={`flex-1 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                  requestedDays === d
                    ? 'bg-purple-600/30 border-purple-500 text-purple-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                {d} {d === '1' ? 'Day' : 'Days'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Email Preview Area */}
      <div className="my-3 z-10 flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-between py-1 text-xs text-slate-400">
          <span className="flex items-center gap-1 font-semibold text-slate-300">
            <FileText className="w-3.5 h-3.5 text-indigo-400" /> Draft Preview
          </span>
          <span className="text-[10px] text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
            Professional Tone
          </span>
        </div>
        <textarea
          readOnly
          value={emailDraft}
          className="w-full flex-1 p-3 rounded-2xl bg-slate-900/80 border border-indigo-500/20 text-slate-300 text-xs font-mono resize-none focus:outline-none leading-relaxed overflow-y-auto"
        />
      </div>

      {/* Action Button */}
      <div className="z-10 pt-2">
        <button
          onClick={handleCopy}
          className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold font-heading flex items-center justify-center gap-2 shadow-lg shadow-purple-950/50 transition-all active:scale-[0.98]"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-300" /> Extension Draft Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" /> Copy Email to Clipboard
            </>
          )}
        </button>
      </div>
    </div>
  );
}
