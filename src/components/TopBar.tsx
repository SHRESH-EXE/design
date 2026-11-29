import React, { useState } from 'react';
import { 
  GraduationCap, 
  Search, 
  QrCode, 
  Bell, 
  RotateCcw, 
  X,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Command
} from 'lucide-react';
import { StudentProfile, ActiveScreen } from '../types';

interface TopBarProps {
  student: StudentProfile;
  activeScreen: ActiveScreen;
  onNavigate: (screen: ActiveScreen) => void;
  onOpenDigitalId: () => void;
  onOpenPlatformStatus: () => void;
  onResetDemo: () => void;
  unreadNoticesCount: number;
}

export const TopBar: React.FC<TopBarProps> = ({
  student,
  onNavigate,
  onOpenDigitalId,
  onOpenPlatformStatus,
  onResetDemo,
  unreadNoticesCount,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults: { title: string; type: string; target: ActiveScreen | 'digitalid' }[] = [
    { title: 'MTH165 — Mathematics for Engineers', type: 'Course • Block 34 Room 402', target: 'dashboard' as const },
    { title: 'CSE111 Lab 08: Recursion & BST', type: 'NeoColab IDE • Due 11:59 PM', target: 'neocolab' as const },
    { title: 'MTH165 CA-3 Continuous Assessment', type: 'OAS Online Exam • 30 Mins', target: 'oas' as const },
    { title: 'Mid-Term Seating (Room 402, Desk C-14)', type: 'Seating Allotment • Autumn 2026', target: 'seating' as const },
    { title: 'Dr. Sandeep Sharma (Mentor — Cabin 408)', type: 'Faculty Directory • SCSE', target: 'dashboard' as const },
    { title: 'Student Digital ID & Turnstile Gate Pass', type: 'Digital NFC Pass • Block 34', target: 'digitalid' as const },
  ].filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.type.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <>
      <header className="sticky top-0 z-30 w-full border-b border-white/[0.08] bg-[#06080F]/85 backdrop-blur-2xl px-4 lg:px-8 py-3 transition-colors">
        <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
          {/* Left: University Identity & Academic Portal Crest */}
          <div className="flex items-center gap-3.5">
            <button 
              onClick={() => onNavigate('dashboard')} 
              className="flex items-center gap-3 text-left cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 flex items-center justify-center text-white font-bold shadow-[0_0_20px_-3px_rgba(255,107,0,0.4)] border border-orange-400/30 group-hover:scale-105 transition-transform duration-200">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm tracking-tight text-white">Lovely Professional University</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                  <span className="text-[10px] font-mono text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-full border border-orange-500/20 font-bold">
                    K23SE
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium">
                  LPU <span className="text-orange-400 font-semibold">OneHub</span> • Student Academic Terminal
                </p>
              </div>
            </button>

            {/* Platform Status indicator */}
            <button
              onClick={onOpenPlatformStatus}
              className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F1523]/80 border border-white/[0.08] hover:border-orange-500/30 text-xs text-slate-300 hover:text-white transition cursor-pointer shadow-panel"
              title="View connected university systems"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-[11px] font-medium text-slate-300">7 Portals Synced</span>
            </button>
          </div>

          {/* Center: Command Palette / Search Trigger */}
          <div className="flex-1 max-w-md mx-2 hidden md:block">
            <button
              onClick={() => setSearchOpen(true)}
              className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#0F1523]/80 border border-white/[0.08] text-slate-400 hover:border-orange-500/40 hover:text-slate-200 text-xs transition cursor-pointer group shadow-inner"
            >
              <span className="flex items-center gap-2.5">
                <Search className="w-3.5 h-3.5 text-slate-500 group-hover:text-orange-400 transition" />
                <span>Search courses, exams, rooms, faculty...</span>
              </span>
              <div className="flex items-center gap-1">
                <kbd className="hidden lg:inline-block font-mono text-[10px] text-slate-400 bg-black/40 px-1.5 py-0.5 rounded border border-white/10">
                  /
                </kbd>
              </div>
            </button>
          </div>

          {/* Right Action Icons & Executive Student Passport */}
          <div className="flex items-center gap-3">
            {/* Priority Notices Bell */}
            <button
              onClick={() => onNavigate('notices')}
              className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
              title="Academic Notices & Circulars"
            >
              <Bell className="w-4 h-4" />
              {unreadNoticesCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-orange-500 ring-2 ring-[#06080F] animate-pulse" />
              )}
            </button>

            {/* Executive Digital Pass Action Button */}
            <button
              onClick={onOpenDigitalId}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-bold text-xs transition-all shadow-[0_0_20px_-3px_rgba(255,107,0,0.35)] cursor-pointer border border-orange-400/30"
              title="Show student digital pass"
            >
              <QrCode className="w-4 h-4" />
              <span className="hidden sm:inline">Digital ID</span>
            </button>

            {/* Profile Avatar & Session Controls */}
            <div className="flex items-center gap-2.5 pl-2.5 border-l border-white/[0.08]">
              <button 
                onClick={() => onNavigate('profile')}
                className="flex items-center gap-2.5 text-left cursor-pointer group"
                title="View Student Profile"
              >
                <div className="relative">
                  <img
                    src={student.avatarUrl}
                    alt={student.name}
                    className="w-8 h-8 rounded-xl object-cover border border-white/15 group-hover:border-orange-400 transition"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#06080F]" />
                </div>
                <div className="hidden lg:block">
                  <p className="text-xs font-bold text-white group-hover:text-orange-400 transition truncate max-w-[120px]">
                    {student.name.split(' ')[0]} {student.name.split(' ')[1]}
                  </p>
                  <p className="text-[10px] text-slate-400 font-mono">
                    {student.regNo}
                  </p>
                </div>
              </button>

              <button
                onClick={onResetDemo}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
                title="Switch Account / Reset Demo"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Obsidian Glass Omni-Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 px-4">
          <div className="w-full max-w-xl glass-panel rounded-3xl shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95)] overflow-hidden border border-white/10 animate-in fade-in zoom-in-95">
            <div className="p-4 border-b border-white/[0.08] flex items-center gap-3 bg-[#0F1523]/95">
              <Search className="w-4 h-4 text-orange-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses, exams, classrooms, faculty, or assignments..."
                autoFocus
                className="flex-1 bg-transparent text-white text-xs focus:outline-none placeholder:text-slate-500 font-sans"
              />
              <button 
                onClick={() => setSearchOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2.5 max-h-80 overflow-y-auto text-xs bg-[#080B11]/90 divide-y divide-white/[0.04]">
              {searchResults.length === 0 ? (
                <div className="p-8 text-center text-slate-400 font-mono">
                  No academic records match "{searchQuery}".
                </div>
              ) : (
                searchResults.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (item.target === 'digitalid') {
                        onOpenDigitalId();
                      } else {
                        onNavigate(item.target as ActiveScreen);
                      }
                      setSearchOpen(false);
                    }}
                    className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-white/[0.06] transition text-left cursor-pointer group"
                  >
                    <div>
                      <p className="font-bold text-white group-hover:text-orange-400 transition">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-slate-400 font-mono mt-0.5">{item.type}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 opacity-0 group-hover:opacity-100 group-hover:text-orange-400 transition" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
