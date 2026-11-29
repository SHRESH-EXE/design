import React from 'react';
import { 
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  QrCode
} from 'lucide-react';
import { StudentProfile } from '../types';
import { mockPlatforms } from '../data/mockData';

interface ProfileViewProps {
  student: StudentProfile;
  onResetDemo: () => void;
  onOpenDigitalId: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  student,
  onResetDemo,
  onOpenDigitalId,
}) => {
  return (
    <div className="space-y-5 pb-20 lg:pb-8 max-w-5xl">
      {/* Student Banner Card in Obsidian Glass */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-white/[0.08] shadow-panel">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <img
              src={student.avatarUrl}
              alt={student.name}
              className="w-16 h-16 rounded-2xl object-cover border border-white/15 shadow-glow-subtle"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">{student.name}</h1>
                <span className="text-xs font-mono text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-md border border-orange-500/20 font-bold">
                  {student.section}
                </span>
              </div>
              <p className="text-xs font-mono text-slate-400 mt-1">
                Reg: {student.regNo} • Roll: {student.rollNo}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                {student.program}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              onClick={onOpenDigitalId}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white text-xs font-semibold transition shadow-glow-subtle cursor-pointer flex items-center gap-1.5 border border-orange-400/30"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Show Digital Pass</span>
            </button>
            <button
              onClick={onResetDemo}
              className="px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] text-slate-200 text-xs font-semibold border border-white/10 transition flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay SSO Login</span>
            </button>
          </div>
        </div>

        {/* Academic Details */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/[0.08] text-xs">
          <div className="p-4 rounded-2xl bg-[#131A2D]/60 border border-white/[0.08] shadow-panel">
            <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block">Cumulative GPA</span>
            <span className="text-xl font-bold text-emerald-400 font-mono mt-1 block">{student.cgpa}</span>
            <span className="text-[10px] text-slate-400 mt-0.5 block">First Year Standing</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#131A2D]/60 border border-white/[0.08] shadow-panel">
            <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block">Current Semester</span>
            <span className="text-xl font-bold text-white font-mono mt-1 block">Sem 1</span>
            <span className="text-[10px] text-slate-400 mt-0.5 block">{student.batch}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#131A2D]/60 border border-white/[0.08] shadow-panel">
            <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block">Campus Residence</span>
            <span className="font-bold text-slate-200 mt-1 block truncate">{student.hostel.split(' ')[0]}</span>
            <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">{student.roomNo}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#131A2D]/60 border border-white/[0.08] shadow-panel">
            <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block">Faculty Mentor</span>
            <span className="font-bold text-slate-200 mt-1 block truncate">{student.mentor.split('(')[0]}</span>
            <span className="text-[10px] text-orange-400 font-mono mt-0.5 block">Cabin 408 (Block 34)</span>
          </div>
        </div>
      </div>

      {/* Connected Platforms */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-white/[0.08] shadow-panel">
        <div className="flex items-center justify-between mb-4 text-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h2 className="font-bold text-white">Unified System Federation</h2>
          </div>
          <span className="text-slate-400 font-mono text-[11px] font-medium">
            Single Session Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {mockPlatforms.map((p) => (
            <div key={p.id} className="p-3.5 rounded-2xl bg-[#131A2D]/50 border border-white/[0.06] text-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-white font-mono">{p.name}</span>
                <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Connected
                </span>
              </div>
              <p className="text-slate-400 text-[11px] truncate">{p.fullName}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
