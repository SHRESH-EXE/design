import React, { useState, useEffect } from 'react';
import { 
  Code2, 
  Play, 
  Send, 
  CheckCircle2, 
  RotateCcw, 
  FileCode, 
  Terminal, 
  Download, 
  X,
  Loader2,
  ShieldCheck,
  Check
} from 'lucide-react';
import { mockCodingProblem, mockStudent } from '../data/mockData';

interface NeoColabWorkspaceProps {
  onBackToDashboard: () => void;
}

export const NeoColabWorkspace: React.FC<NeoColabWorkspaceProps> = ({
  onBackToDashboard,
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState<'cpp' | 'python' | 'java'>('cpp');
  const [code, setCode] = useState<string>(mockCodingProblem.starterCodes.cpp);
  const [running, setRunning] = useState(false);
  const [testResults, setTestResults] = useState<any[]>(mockCodingProblem.sampleCases);
  const [activeTab, setActiveTab] = useState<'problem' | 'testcases'>('problem');
  const [submissionReceipt, setSubmissionReceipt] = useState<any | null>(null);

  useEffect(() => {
    setCode(mockCodingProblem.starterCodes[selectedLanguage]);
  }, [selectedLanguage]);

  const handleRunCode = () => {
    setRunning(true);
    setTimeout(() => {
      setRunning(false);
      setTestResults(mockCodingProblem.sampleCases.map(c => ({ ...c, passed: true })));
      setActiveTab('testcases');
    }, 700);
  };

  const handleSubmitCode = () => {
    setRunning(true);
    setTimeout(() => {
      setRunning(false);
      const receipt = {
        receiptId: `NC-2026-94812-${Math.floor(1000 + Math.random() * 9000)}`,
        problemId: mockCodingProblem.id,
        course: mockCodingProblem.course,
        studentName: mockStudent.name,
        regNo: mockStudent.regNo,
        language: selectedLanguage.toUpperCase(),
        timestamp: new Date().toLocaleString(),
        status: 'ACCEPTED (100/100 Points)',
        passedTestCases: '20 / 20 Cases (2 Sample + 18 Hidden)',
        executionTime: '14 ms',
        memory: '4.2 MB',
        verificationHash: '0x8F9B2C4D7A1E3B8F0429AA984210'
      };
      setSubmissionReceipt(receipt);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#080B11] text-slate-100 flex flex-col font-sans">
      {/* Top Embedded Workspace Bar */}
      <header className="border-b border-white/[0.08] bg-[#080B11]/90 backdrop-blur-xl px-4 py-2.5 flex items-center justify-between gap-3 shadow-panel">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToDashboard}
            className="px-3 py-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/[0.08] transition text-xs font-semibold cursor-pointer border border-white/10 flex items-center gap-1.5"
          >
            ← Back to Hub
          </button>
          
          <div className="h-4 w-px bg-white/10 hidden sm:block" />

          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <Code2 className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="font-bold text-xs text-white">NeoColab IDE</span>
              <span className="text-slate-400 text-xs hidden sm:inline ml-2 font-mono">
                {mockCodingProblem.course.split('—')[0]}
              </span>
            </div>
          </div>
        </div>

        {/* Language selector & sync status */}
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-emerald-400 font-mono hidden md:flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Autosave: Synced
          </span>

          <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/[0.08]">
            {(['cpp', 'python', 'java'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition uppercase cursor-pointer ${
                  selectedLanguage === lang
                    ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-glow-subtle'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {lang === 'cpp' ? 'C++' : lang}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Split-Pane */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Left Pane: Problem Description (5 cols) */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#0B0F19]/60 backdrop-blur-md flex flex-col h-[50vh] lg:h-[calc(100vh-50px)] overflow-y-auto">
          {/* Tabs */}
          <div className="flex items-center border-b border-white/[0.08] px-4 bg-[#0F1523]/80 sticky top-0 z-10 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('problem')}
              className={`py-3 px-3.5 border-b-2 transition cursor-pointer ${
                activeTab === 'problem'
                  ? 'border-orange-500 text-orange-400 font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Problem Description
            </button>
            <button
              onClick={() => setActiveTab('testcases')}
              className={`py-3 px-3.5 border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'testcases'
                  ? 'border-orange-500 text-orange-400 font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>Test Cases</span>
              <span className="w-4 h-4 rounded-full bg-white/10 text-slate-300 text-[10px] flex items-center justify-center font-mono">
                {testResults.length}
              </span>
            </button>
          </div>

          <div className="p-5 space-y-4 flex-1">
            {activeTab === 'problem' ? (
              <>
                <div>
                  <div className="flex items-center gap-2 mb-1.5 text-[11px] font-mono">
                    <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      {mockCodingProblem.difficulty}
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400">Time Limit: {mockCodingProblem.timeLimit}</span>
                  </div>
                  <h1 className="text-sm sm:text-base font-bold text-white">
                    {mockCodingProblem.title}
                  </h1>
                </div>

                <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap bg-[#131A2D]/50 p-4 rounded-2xl border border-white/[0.08] shadow-panel">
                  {mockCodingProblem.problemDescription}
                </div>

                <div>
                  <h3 className="text-xs font-bold text-white mb-2 font-mono">Constraints:</h3>
                  <ul className="space-y-1 text-xs text-slate-300 font-mono bg-[#131A2D]/50 p-3.5 rounded-xl border border-white/[0.08]">
                    {mockCodingProblem.constraints.map((c, i) => (
                      <li key={i} className="text-slate-400">• <span className="text-slate-200">{c}</span></li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold text-white mb-2 font-mono">Sample Test Cases:</h3>
                  <div className="space-y-2.5">
                    {mockCodingProblem.sampleCases.map((sc) => (
                      <div key={sc.id} className="p-3 rounded-xl bg-[#131A2D]/60 border border-white/[0.08] font-mono text-xs">
                        <div className="text-slate-300 mb-1">
                          <span className="text-slate-500">Input: </span>{sc.input}
                        </div>
                        <div className="text-emerald-400 font-semibold">
                          <span className="text-slate-500">Expected Output: </span>{sc.expectedOutput}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-2.5">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> All Sample Cases Passed
                  </span>
                  <span className="font-mono text-[11px] text-emerald-400">12ms Execution</span>
                </div>

                {testResults.map((tc) => (
                  <div key={tc.id} className="p-3.5 rounded-xl bg-[#131A2D]/60 border border-white/[0.08] space-y-2 text-xs font-mono">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">Case #{tc.id}</span>
                      <span className="text-emerald-400 font-semibold text-[11px] flex items-center gap-1">
                        <Check className="w-3 h-3" /> Passed
                      </span>
                    </div>
                    <div className="bg-black/40 p-2.5 rounded-lg text-slate-300 border border-white/[0.04]">
                      <span className="text-slate-500 block text-[10px]">Input:</span>
                      {tc.input}
                    </div>
                    <div className="bg-black/40 p-2.5 rounded-lg text-emerald-300 border border-white/[0.04]">
                      <span className="text-slate-500 block text-[10px]">Output:</span>
                      {tc.actualOutput || tc.expectedOutput}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Code Editor (7 cols) */}
        <div className="lg:col-span-7 bg-[#080B11] flex flex-col h-[50vh] lg:h-[calc(100vh-50px)]">
          {/* Editor Header */}
          <div className="p-2.5 border-b border-white/[0.08] bg-[#0F1523]/80 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2 font-mono">
              <FileCode className="w-3.5 h-3.5 text-orange-400" />
              <span className="text-slate-200">solution.{selectedLanguage === 'cpp' ? 'cpp' : selectedLanguage === 'python' ? 'py' : 'java'}</span>
            </div>
            <button
              onClick={() => setCode(mockCodingProblem.starterCodes[selectedLanguage])}
              className="text-slate-400 hover:text-white flex items-center gap-1 text-[11px] transition cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Editor Textarea with Line Numbers */}
          <div className="flex-1 relative overflow-hidden bg-[#080B11] flex">
            <div className="w-10 bg-[#06080E] border-r border-white/[0.06] p-2.5 font-mono text-[11px] text-slate-600 select-none text-right">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="leading-5">{i + 1}</div>
              ))}
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="flex-1 bg-transparent p-2.5 font-mono text-xs text-emerald-300 resize-none focus:outline-none leading-5 selection:bg-orange-500/30 selection:text-white"
            />
          </div>

          {/* Action Bar Footer */}
          <div className="p-2.5 border-t border-white/[0.08] bg-[#0F1523]/90 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
              <Terminal className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline">GCC 13.2 / C++20 Sandbox</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleRunCode}
                disabled={running}
                className="px-3.5 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-semibold border border-white/10 transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
              >
                {running ? <Loader2 className="w-3.5 h-3.5 animate-spin text-orange-400" /> : <Play className="w-3.5 h-3.5 text-orange-400" />}
                <span>Run Tests</span>
              </button>

              <button
                onClick={handleSubmitCode}
                disabled={running}
                className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white text-xs font-semibold transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer shadow-glow-subtle border border-orange-400/30"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Code</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Submission Receipt Modal in Obsidian Glass */}
      {submissionReceipt && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md glass-panel rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border border-white/10 overflow-hidden animate-in fade-in zoom-in-95">
            <div className="p-4 border-b border-white/[0.08] flex items-center justify-between bg-[#0F1523]/90">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Submission Accepted</h3>
              </div>
              <button
                onClick={() => setSubmissionReceipt(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3 text-xs">
              <div className="p-4 rounded-2xl bg-[#131A2D]/80 border border-white/[0.08] space-y-2.5 shadow-panel font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Receipt ID:</span>
                  <span className="text-orange-400 font-bold">{submissionReceipt.receiptId}</span>
                </div>
                <div className="flex justify-between font-sans">
                  <span className="text-slate-400">Student:</span>
                  <span className="text-slate-200 font-medium">{submissionReceipt.studentName} ({submissionReceipt.regNo})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Evaluation:</span>
                  <span className="font-bold text-emerald-400">100 / 100 Points</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Execution Time:</span>
                  <span className="text-slate-300">{submissionReceipt.executionTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Verification Hash:</span>
                  <span className="text-slate-500 text-[10px] truncate max-w-[180px]">{submissionReceipt.verificationHash}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Timestamp:</span>
                  <span className="text-slate-300 text-[11px]">{submissionReceipt.timestamp}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#080B11]/60 border-t border-white/[0.08] flex items-center justify-between gap-2">
              <button
                onClick={() => alert(`Receipt ${submissionReceipt.receiptId} downloaded.`)}
                className="px-3.5 py-1.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border border-white/10"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save PDF</span>
              </button>

              <button
                onClick={() => {
                  setSubmissionReceipt(null);
                  onBackToDashboard();
                }}
                className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white text-xs font-semibold transition cursor-pointer shadow-glow-subtle"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
