import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Camera, 
  Mic, 
  Wifi, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  Calculator, 
  Download, 
  ArrowRight, 
  X,
  Loader2,
  Check
} from 'lucide-react';
import { mockOASQuestions, mockStudent } from '../data/mockData';
import { OASQuestion } from '../types';

interface OASExamWorkspaceProps {
  onBackToDashboard: () => void;
}

export const OASExamWorkspace: React.FC<OASExamWorkspaceProps> = ({
  onBackToDashboard,
}) => {
  const [step, setStep] = useState<'preflight' | 'exam' | 'submitted'>('preflight');

  // Pre-flight checks state
  const [cameraOk, setCameraOk] = useState(false);
  const [micOk, setMicOk] = useState(false);
  const [netOk, setNetOk] = useState(false);
  const [proctorOk, setProctorOk] = useState(false);

  // Exam state
  const [questions, setQuestions] = useState<OASQuestion[]>(mockOASQuestions);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(1785); // 29:45
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcInput, setCalcInput] = useState('');

  // Submission receipt data
  const [receipt, setReceipt] = useState<any | null>(null);

  useEffect(() => {
    if (step === 'preflight') {
      const t1 = setTimeout(() => setCameraOk(true), 250);
      const t2 = setTimeout(() => setMicOk(true), 500);
      const t3 = setTimeout(() => setNetOk(true), 750);
      const t4 = setTimeout(() => setProctorOk(true), 1000);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
      };
    }
  }, [step]);

  useEffect(() => {
    if (step === 'exam') {
      const timer = setInterval(() => {
        setTimeLeftSeconds((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [step]);

  const allChecksPassed = cameraOk && micOk && netOk && proctorOk;

  const handleSelectOption = (questionId: number, optionId: string) => {
    setQuestions(prev => prev.map(q => q.id === questionId ? { ...q, selectedOption: optionId } : q));
  };

  const handleToggleReview = (questionId: number) => {
    setQuestions(prev => prev.map(q => q.id === questionId ? { ...q, markedForReview: !q.markedForReview } : q));
  };

  const handleExamSubmit = () => {
    const rec = {
      receiptNumber: `OAS-2026-MTH165-${Math.floor(100000 + Math.random() * 900000)}`,
      examName: "MTH165 — Continuous Assessment CA-3",
      studentName: mockStudent.name,
      regNo: mockStudent.regNo,
      section: mockStudent.section,
      submittedAt: new Date().toLocaleString(),
      totalQuestions: questions.length,
      answeredCount: questions.filter(q => q.selectedOption !== null).length,
      cryptographicHash: "0x8F9B2C4D7A1E3B8F0429AA984210"
    };

    setReceipt(rec);
    setStep('submitted');
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#080B11] text-slate-100 flex flex-col font-sans">
      {/* Top Header */}
      <header className="border-b border-white/[0.08] bg-[#080B11]/90 backdrop-blur-xl px-4 py-2.5 flex items-center justify-between gap-3 shadow-panel">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToDashboard}
            className="px-3 py-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/[0.08] transition text-xs font-semibold cursor-pointer border border-white/10"
          >
            ← Exit Exam
          </button>
          
          <div className="h-4 w-px bg-white/10 hidden sm:block" />

          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <FileText className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-xs text-white">OAS Online Exam</span>
            <span className="text-slate-400 text-xs hidden sm:inline font-mono">
              • MTH165 CA-3 Continuous Assessment
            </span>
          </div>
        </div>

        {step === 'exam' && (
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setCalcOpen(!calcOpen)}
              className="px-3 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-slate-200 border border-white/10 transition flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
              title="Calculator"
            >
              <Calculator className="w-3.5 h-3.5 text-orange-400" />
              <span className="hidden sm:inline">Calculator</span>
            </button>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0F1523] border border-white/10 text-orange-400 font-mono text-xs font-bold shadow-glow-subtle">
              <Clock className="w-3.5 h-3.5 text-orange-400" />
              <span>{formatTimer(timeLeftSeconds)}</span>
            </div>
          </div>
        )}
      </header>

      {/* Step 1: Pre-Flight Check */}
      {step === 'preflight' ? (
        <main className="flex-1 max-w-xl mx-auto w-full p-4 sm:p-6 flex flex-col justify-center">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] border border-white/10">
            <div className="text-center mb-6">
              <h2 className="text-lg font-bold text-white tracking-tight">
                Exam Readiness Verification
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Hardware & lockdown security verification for <strong className="text-slate-200">{mockStudent.name}</strong> ({mockStudent.regNo})
              </p>
            </div>

            <div className="space-y-3 mb-6 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#131A2D]/60 border border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Camera className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-200 font-semibold">Webcam Feed</span>
                </div>
                {cameraOk ? (
                  <span className="text-emerald-400 flex items-center gap-1.5 font-bold font-mono">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Active
                  </span>
                ) : (
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Verifying...
                  </span>
                )}
              </div>

              <div className="p-3.5 rounded-2xl bg-[#131A2D]/60 border border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mic className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-200 font-semibold">Microphone Stream</span>
                </div>
                {micOk ? (
                  <span className="text-emerald-400 flex items-center gap-1.5 font-bold font-mono">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Calibrated
                  </span>
                ) : (
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Verifying...
                  </span>
                )}
              </div>

              <div className="p-3.5 rounded-2xl bg-[#131A2D]/60 border border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Wifi className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-200 font-semibold">Network Latency</span>
                </div>
                {netOk ? (
                  <span className="text-emerald-400 flex items-center gap-1.5 font-bold font-mono">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 18ms (Stable)
                  </span>
                ) : (
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Pinging...
                  </span>
                )}
              </div>

              <div className="p-3.5 rounded-2xl bg-[#131A2D]/60 border border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-200 font-semibold">Proctor Lockdown Engine</span>
                </div>
                {proctorOk ? (
                  <span className="text-emerald-400 flex items-center gap-1.5 font-bold font-mono">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Locked
                  </span>
                ) : (
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" /> Initializing...
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={() => setStep('exam')}
              disabled={!allChecksPassed}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-semibold text-xs transition shadow-glow-amber flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer border border-orange-400/30"
            >
              <span>{allChecksPassed ? 'Begin Continuous Assessment (30 mins)' : 'Verifying Security Suite...'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </main>
      ) : step === 'exam' ? (
        /* Step 2: Live MCQ Engine */
        <main className="flex-1 max-w-4xl mx-auto w-full p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="glass-panel rounded-3xl p-5 sm:p-6 shadow-panel border border-white/10">
              <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.08] text-xs">
                <span className="font-bold text-orange-400 font-mono">
                  Question {currentQIndex + 1} of {questions.length}
                </span>
                <button
                  onClick={() => handleToggleReview(questions[currentQIndex].id)}
                  className={`px-3 py-1 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    questions[currentQIndex].markedForReview
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      : 'bg-white/[0.05] text-slate-300 hover:text-white border border-white/10'
                  }`}
                >
                  {questions[currentQIndex].markedForReview ? 'Marked for Review' : 'Mark for Review'}
                </button>
              </div>

              {/* Question Text */}
              <div className="my-5">
                <p className="text-sm font-semibold text-white leading-relaxed">
                  {questions[currentQIndex].question}
                </p>
                {questions[currentQIndex].latex && (
                  <div className="mt-3 p-3.5 rounded-xl bg-black/50 border border-orange-500/25 font-mono text-xs text-orange-300 text-center shadow-glow-subtle font-semibold">
                    {questions[currentQIndex].latex}
                  </div>
                )}
              </div>

              {/* Options */}
              <div className="space-y-2.5 my-5">
                {questions[currentQIndex].options.map((opt) => {
                  const isSelected = questions[currentQIndex].selectedOption === opt.id;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => handleSelectOption(questions[currentQIndex].id, opt.id)}
                      className={`p-3.5 rounded-2xl border text-xs transition cursor-pointer flex items-center gap-3 ${
                        isSelected
                          ? 'bg-orange-500/15 border-orange-500/40 text-white font-semibold shadow-glow-subtle'
                          : 'bg-[#131A2D]/50 border-white/[0.06] text-slate-300 hover:bg-[#182138]/70 hover:border-white/15'
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                        isSelected ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white' : 'bg-black/40 text-slate-400 border border-white/10'
                      }`}>
                        {opt.label}
                      </span>
                      <span>{opt.text}</span>
                    </div>
                  );
                })}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-white/[0.08]">
                <button
                  onClick={() => setCurrentQIndex(Math.max(0, currentQIndex - 1))}
                  disabled={currentQIndex === 0}
                  className="px-4 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-xs font-semibold text-slate-300 disabled:opacity-40 transition border border-white/10 cursor-pointer"
                >
                  Previous
                </button>

                {currentQIndex < questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentQIndex(currentQIndex + 1)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-xs font-semibold text-white transition cursor-pointer shadow-glow-subtle"
                  >
                    Next Question →
                  </button>
                ) : (
                  <button
                    onClick={handleExamSubmit}
                    className="px-4.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition cursor-pointer shadow-sm"
                  >
                    Submit Exam
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Palette & Calculator */}
          <div className="lg:col-span-4 space-y-4">
            <div className="glass-panel rounded-3xl p-4.5 shadow-panel border border-white/10">
              <h3 className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider font-mono">
                Question Palette
              </h3>

              <div className="grid grid-cols-4 gap-2 mb-3.5">
                {questions.map((q, idx) => {
                  const isCurrent = currentQIndex === idx;
                  const isAnswered = q.selectedOption !== null;
                  const isReview = q.markedForReview;

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentQIndex(idx)}
                      className={`h-9 rounded-xl font-mono text-xs font-bold transition flex items-center justify-center cursor-pointer ${
                        isCurrent
                          ? 'border-2 border-orange-500 bg-orange-500/20 text-orange-300 shadow-glow-subtle'
                          : isAnswered
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : isReview
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-[#131A2D]/60 text-slate-400 border border-white/[0.08] hover:border-white/20'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5 text-[11px] text-slate-400 pt-3 border-t border-white/[0.08] font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Answered ({questions.filter(q => q.selectedOption !== null).length})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>Marked for Review ({questions.filter(q => q.markedForReview).length})</span>
                </div>
              </div>
            </div>

            {/* Scientific Calculator Tool in Obsidian Glass */}
            {calcOpen && (
              <div className="glass-panel rounded-3xl p-4 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.85)] border border-white/10 bg-[#0F1523]/95">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.08] mb-2.5">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Calculator className="w-3.5 h-3.5 text-orange-400" /> Quick Calculator
                  </span>
                  <button onClick={() => setCalcOpen(false)} className="text-slate-400 hover:text-white">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="p-2.5 rounded-xl bg-black/60 border border-white/10 font-mono text-right text-xs text-orange-300 mb-2.5 h-8 flex items-center justify-end font-bold shadow-inner">
                  {calcInput || '0'}
                </div>
                <div className="grid grid-cols-4 gap-1.5 text-xs font-mono">
                  {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+'].map((btn) => (
                    <button
                      key={btn}
                      onClick={() => {
                        if (btn === '=') {
                          try {
                            const sanitized = calcInput.replace(/[^0-9+\-*/.]/g, '');
                            const result = new Function(`return (${sanitized})`)();
                            setCalcInput(String(Number(result.toFixed(4))));
                          } catch (e) {
                            setCalcInput('Err');
                          }
                        } else {
                          setCalcInput(calcInput + btn);
                        }
                      }}
                      className="p-2 rounded-xl bg-[#131A2D] hover:bg-[#182138] text-slate-200 border border-white/10 transition font-semibold active:scale-95"
                    >
                      {btn}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      ) : (
        /* Step 3: Submission Receipt */
        <main className="flex-1 max-w-md mx-auto w-full p-4 sm:p-6 flex flex-col justify-center">
          <div className="glass-panel rounded-3xl p-6 sm:p-7 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] border border-white/10 animate-in fade-in zoom-in-95">
            <div className="text-center mb-6">
              <CheckCircle2 className="w-9 h-9 text-emerald-400 mx-auto mb-2.5" />
              <h2 className="text-base font-bold text-white">
                Exam Successfully Submitted
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Cryptographic receipt timestamped on university ledger
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#131A2D]/80 border border-white/[0.08] space-y-2.5 text-xs shadow-panel font-mono">
              <div className="flex justify-between border-b border-white/[0.08] pb-2">
                <span className="text-slate-400">Receipt No:</span>
                <span className="text-orange-400 font-bold">{receipt?.receiptNumber}</span>
              </div>
              <div className="flex justify-between font-sans">
                <span className="text-slate-400">Course:</span>
                <span className="text-white font-medium">MTH165 CA-3</span>
              </div>
              <div className="flex justify-between font-sans">
                <span className="text-slate-400">Student:</span>
                <span className="text-white font-medium">{receipt?.studentName} ({receipt?.regNo})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Answered:</span>
                <span className="text-emerald-400 font-bold">{receipt?.answeredCount} / {receipt?.totalQuestions} Questions</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Hash:</span>
                <span className="text-slate-500 text-[10px] truncate max-w-[180px]">{receipt?.cryptographicHash}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Timestamp:</span>
                <span className="text-slate-300 text-[11px]">{receipt?.submittedAt}</span>
              </div>
            </div>

            <div className="mt-6 flex gap-2.5">
              <button
                onClick={() => alert(`Receipt ${receipt?.receiptNumber} downloaded.`)}
                className="flex-1 py-2.5 px-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer border border-white/10"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save PDF</span>
              </button>

              <button
                onClick={onBackToDashboard}
                className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-glow-subtle"
              >
                <span>Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </main>
      )}
    </div>
  );
};
