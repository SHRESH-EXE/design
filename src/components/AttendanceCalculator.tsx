import React, { useState } from 'react';
import { 
  Percent, 
  RotateCcw, 
  Minus, 
  Plus, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';
import { SubjectAttendance } from '../types';

interface AttendanceCalculatorProps {
  subjects: SubjectAttendance[];
}

export const AttendanceCalculator: React.FC<AttendanceCalculatorProps> = ({ subjects }) => {
  const [selectedSubjectCode, setSelectedSubjectCode] = useState<string>('MTH165');
  const [simulatedSkips, setSimulatedSkips] = useState<number>(0);

  const totalAttended = subjects.reduce((sum, s) => sum + s.attended, 0);
  const totalConducted = subjects.reduce((sum, s) => sum + s.conducted, 0);
  const overallPercentage = ((totalAttended / totalConducted) * 100).toFixed(1);

  const isOverall = selectedSubjectCode === 'OVERALL';
  const currentSubject = subjects.find(s => s.code === selectedSubjectCode);

  const baseAttended = isOverall ? totalAttended : (currentSubject?.attended || 0);
  const baseConducted = isOverall ? totalConducted : (currentSubject?.conducted || 0);

  const projectedAttended = baseAttended;
  const projectedConducted = baseConducted + simulatedSkips;
  const projectedPercentage = projectedConducted > 0 
    ? ((projectedAttended / projectedConducted) * 100).toFixed(1)
    : '0.0';

  const numProjected = parseFloat(projectedPercentage);
  const isSafe = numProjected >= 75.0;

  const maxSafeSkips = Math.max(0, Math.floor((baseAttended - 0.75 * baseConducted) / 0.75));

  const neededAttends = !isSafe 
    ? Math.max(1, Math.ceil((0.75 * projectedConducted - projectedAttended) / 0.25))
    : 0;

  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-white/[0.08] shadow-panel">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <span>Attendance & 75% Regulatory Compliance</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time biometric & lecture synchronization • Min 75% required for exams
          </p>
        </div>

        {/* Overall aggregate */}
        <div className="flex items-center gap-3 bg-[#0F1523]/80 px-4 py-2 rounded-2xl border border-white/[0.08] self-start sm:self-auto">
          <div className="text-right">
            <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block">Aggregated</span>
            <span className="text-xs text-slate-400 font-mono">{totalAttended}/{totalConducted} classes</span>
          </div>
          <div className="text-xl font-bold font-mono text-emerald-400 pl-3 border-l border-white/10">
            {overallPercentage}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Course Progress List (7 cols) */}
        <div className="lg:col-span-7 space-y-2.5">
          {subjects.map((sub) => {
            const isBorder = sub.percentage >= 75 && sub.percentage < 78;
            const isSelected = selectedSubjectCode === sub.code;

            return (
              <div 
                key={sub.code}
                onClick={() => {
                  setSelectedSubjectCode(sub.code);
                  setSimulatedSkips(0);
                }}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-orange-500/10 border-orange-500/40 shadow-glow-subtle' 
                    : 'bg-[#131A2D]/40 border-white/[0.06] hover:bg-[#182138]/60 hover:border-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-orange-400 bg-black/40 px-2 py-0.5 rounded-lg border border-white/10 text-[11px]">
                      {sub.code}
                    </span>
                    <span className="font-semibold text-white truncate max-w-[180px] sm:max-w-xs">
                      {sub.title}
                    </span>
                    {isBorder && (
                      <span className="text-[10px] px-2 py-0.2 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-medium">
                        Borderline
                      </span>
                    )}
                  </div>

                  <div className="text-right flex items-center gap-2 font-mono">
                    <span className="text-slate-400 text-[11px]">{sub.attended}/{sub.conducted}</span>
                    <span className={`font-bold ${
                      sub.percentage < 75 ? 'text-rose-400' : isBorder ? 'text-amber-300' : 'text-emerald-400'
                    }`}>
                      {sub.percentage}%
                    </span>
                  </div>
                </div>

                {/* Progress Track */}
                <div className="relative w-full h-1.5 rounded-full bg-black/40 overflow-hidden">
                  <div 
                    className="absolute top-0 bottom-0 w-0.5 bg-white/40 z-10" 
                    style={{ left: '75%' }} 
                    title="75% Regulatory Line" 
                  />
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      sub.percentage < 75
                        ? 'bg-rose-500'
                        : isBorder
                        ? 'bg-amber-400'
                        : 'bg-emerald-400'
                    }`}
                    style={{ width: `${Math.min(100, sub.percentage)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* "Can I Skip?" Simulator (5 cols) */}
        <div className="lg:col-span-5 bg-[#0F1523]/80 border border-white/[0.08] rounded-2xl p-4 sm:p-5 flex flex-col justify-between shadow-panel">
          <div>
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                "Can I Skip?" Simulator
              </h3>
              {simulatedSkips > 0 && (
                <button
                  onClick={() => setSimulatedSkips(0)}
                  className="text-[11px] text-slate-400 hover:text-orange-400 flex items-center gap-1 transition cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {/* Course Selector */}
            <div className="mb-3.5">
              <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">Selected Subject</label>
              <select
                value={selectedSubjectCode}
                onChange={(e) => {
                  setSelectedSubjectCode(e.target.value);
                  setSimulatedSkips(0);
                }}
                className="w-full px-3 py-2 rounded-xl bg-[#080B11]/90 border border-white/10 text-xs text-white focus:outline-none focus:border-orange-500 font-mono transition"
              >
                <option value="OVERALL">Overall Aggregate</option>
                {subjects.map(s => (
                  <option key={s.code} value={s.code}>
                    {s.code} — {s.title} ({s.percentage}%)
                  </option>
                ))}
              </select>
            </div>

            {/* Stepper for skipped lectures */}
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/[0.08] mb-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-white block font-semibold">Classes to skip</span>
                  <span className="text-[11px] text-slate-400">Simulate upcoming absences</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSimulatedSkips(Math.max(0, simulatedSkips - 1))}
                    disabled={simulatedSkips === 0}
                    className="w-7 h-7 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] text-slate-200 disabled:opacity-30 flex items-center justify-center transition cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono font-bold text-sm text-white w-6 text-center">
                    {simulatedSkips}
                  </span>
                  <button
                    onClick={() => setSimulatedSkips(simulatedSkips + 1)}
                    className="w-7 h-7 rounded-lg bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 flex items-center justify-center transition cursor-pointer font-bold border border-orange-500/30"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Projected Result Card */}
            <div className={`p-3.5 rounded-xl border text-xs transition-all ${
              !isSafe
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
            }`}>
              <div className="flex items-center justify-between mb-1.5 font-semibold">
                <span>Projected Attendance</span>
                <span className={`font-mono font-bold text-sm ${
                  !isSafe ? 'text-rose-400' : 'text-emerald-400'
                }`}>
                  {projectedPercentage}%
                </span>
              </div>

              {!isSafe ? (
                <div className="flex items-start gap-1.5 text-[11px] text-rose-300 mt-2 pt-2 border-t border-rose-500/20">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    Breaches 75% limit. You must attend the next <strong>{neededAttends} consecutive class{neededAttends > 1 ? 'es' : ''}</strong> to recover eligibility.
                  </span>
                </div>
              ) : (
                <div className="flex items-start gap-1.5 text-[11px] text-emerald-300 mt-2 pt-2 border-t border-emerald-500/20">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    {maxSafeSkips > 0
                      ? `Safe: You can skip up to ${maxSafeSkips} more class${maxSafeSkips > 1 ? 'es' : ''} without falling below 75%.`
                      : 'Zero margin: Any additional skip will trigger attendance condonation.'}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-3.5 text-[11px] text-slate-500 text-center font-mono">
            {baseAttended} attended / {projectedConducted} conducted
          </div>
        </div>
      </div>
    </div>
  );
};
