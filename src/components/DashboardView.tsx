import React from 'react';
import { 
  Navigation, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Building2, 
  Clock, 
  QrCode, 
  ShieldCheck, 
  AlertTriangle, 
  CalendarClock, 
  Bell, 
  Sparkles,
  ChevronRight,
  Wifi,
  ExternalLink
} from 'lucide-react';
import { StudentProfile, ScheduleItem, SubjectAttendance, DeadlineItem, ActiveScreen } from '../types';
import { AttendanceCalculator } from './AttendanceCalculator';

interface DashboardViewProps {
  student: StudentProfile;
  schedule: ScheduleItem[];
  attendance: SubjectAttendance[];
  deadlines: DeadlineItem[];
  onOpenMap: (room?: string, block?: string) => void;
  onOpenDigitalId: () => void;
  onNavigate: (screen: ActiveScreen) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  student,
  schedule,
  attendance,
  deadlines,
  onOpenMap,
  onOpenDigitalId,
  onNavigate,
}) => {
  const nextClass = schedule.find(s => s.status === 'upcoming') || schedule[2];
  const urgentDeadlines = deadlines.filter(d => d.urgent);
  const totalAttended = attendance.reduce((sum, s) => sum + s.attended, 0);
  const totalConducted = attendance.reduce((sum, s) => sum + s.conducted, 0);
  const overallPercentage = ((totalAttended / totalConducted) * 100).toFixed(1);

  return (
    <div className="space-y-6 pb-20 lg:pb-8 max-w-7xl mx-auto">
      
      {/* 1. Executive Top Greeting & Real-time Academic Status */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-bold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Verified Academic Session
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-400">
              Autumn Term 2026 • Section <strong className="text-orange-400 font-bold">{student.section}</strong>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Welcome back, {student.name.split(' ')[0]}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            {student.program} • Campus Resident ({student.hostel.split(' ')[0]})
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start lg:self-auto">
          <div className="text-xs text-slate-300 font-mono bg-[#0F1523]/80 px-3.5 py-2 rounded-2xl border border-white/[0.08] shadow-panel flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-400" />
            <span>Wednesday, 25 Nov 2026</span>
          </div>

          <button
            onClick={onOpenDigitalId}
            className="px-3.5 py-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-bold text-xs transition shadow-glow-subtle flex items-center gap-1.5 cursor-pointer border border-orange-400/30"
          >
            <QrCode className="w-4 h-4" />
            <span>Gate Pass</span>
          </button>
        </div>
      </div>

      {/* 2. Top 4 Instant Telemetry Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        
        {/* Metric 1: Next Academic Class */}
        <div className="p-4 rounded-2xl bg-[#0F1523]/80 border border-white/[0.08] shadow-panel space-y-2 relative overflow-hidden group">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
              Next Class
            </span>
            <span className="px-2 py-0.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 font-mono text-[10px] font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-ping" />
              In 12 mins
            </span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white truncate font-mono">{nextClass.courseCode}</h3>
            <p className="text-[11px] text-slate-400 truncate mt-0.5">{nextClass.courseTitle.split('(')[0]}</p>
          </div>
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>{nextClass.room}</span>
            <span className="text-orange-400 font-semibold">{nextClass.block}</span>
          </div>
        </div>

        {/* Metric 2: Statutory 75% Attendance Compliance */}
        <div className="p-4 rounded-2xl bg-[#0F1523]/80 border border-white/[0.08] shadow-panel space-y-2 relative overflow-hidden group">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
              Statutory Attendance
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-[10px] font-bold">
              Safe &gt; 75%
            </span>
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-emerald-400 font-mono tracking-tight">{overallPercentage}%</h3>
            <p className="text-[11px] text-slate-400 mt-0.5 font-mono">{totalAttended} attended of {totalConducted} held</p>
          </div>
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Safe margin:</span>
            <span className="text-emerald-400 font-bold">+2 classes</span>
          </div>
        </div>

        {/* Metric 3: Urgent Deadlines Watch */}
        <div className="p-4 rounded-2xl bg-[#0F1523]/80 border border-white/[0.08] shadow-panel space-y-2 relative overflow-hidden group">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
              Pending Submissions
            </span>
            <span className="px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 font-mono text-[10px] font-bold">
              Due Today
            </span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white truncate font-mono">NeoColab Lab 08</h3>
            <p className="text-[11px] text-slate-400 truncate mt-0.5">Binary Tree Maximum Path Sum</p>
          </div>
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Due at 11:59 PM</span>
            <span className="text-rose-400 font-bold">In 8 hrs</span>
          </div>
        </div>

        {/* Metric 4: Turnstile Digital Pass */}
        <div className="p-4 rounded-2xl bg-[#0F1523]/80 border border-white/[0.08] shadow-panel space-y-2 relative overflow-hidden group">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
              Turnstile Clearance
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-[10px] font-bold flex items-center gap-1">
              <Wifi className="w-2.5 h-2.5 text-emerald-400 animate-pulse" />
              NFC Active
            </span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white truncate font-mono">Block 34 CSE Labs</h3>
            <p className="text-[11px] text-slate-400 truncate mt-0.5">Turnstile Terminal #04 Ready</p>
          </div>
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>Hardware Token:</span>
            <span className="text-slate-300 font-semibold">0x8F9B...4210</span>
          </div>
        </div>

      </div>

      {/* 3. Two-Column Master Command Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Primary Cockpit (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* A. Next Lecture Command Terminal */}
          <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-white/[0.08] shadow-panel relative overflow-hidden">
            {/* Subtle top amber hairline glow */}
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-orange-400/50 to-transparent" />
            <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 relative z-10 mb-6">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-orange-500/15 text-orange-400 text-xs font-bold border border-orange-500/30 flex items-center gap-1.5 shadow-glow-subtle font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-ping" />
                    Lecture in 12 mins
                  </span>
                  <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    {nextClass.startTime} – {nextClass.endTime}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-mono text-xs font-bold text-orange-400 bg-orange-500/10 px-2.5 py-0.5 rounded-lg border border-orange-500/20">
                      {nextClass.courseCode}
                    </span>
                    <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {nextClass.courseTitle}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5 font-sans">
                    Course Faculty: <strong className="text-slate-200 font-medium">{nextClass.faculty}</strong> • School of Computer Science
                  </p>
                </div>

                {/* Venue Location Badges */}
                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-300 font-mono">
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#080B11]/80 border border-white/[0.08]">
                    <Building2 className="w-3.5 h-3.5 text-orange-400" />
                    <span>{nextClass.block}</span>
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#080B11]/80 border border-white/[0.08]">
                    <MapPin className="w-3.5 h-3.5 text-orange-400" />
                    <span>{nextClass.room} (Floor {nextClass.floor}, {nextClass.wing})</span>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-row sm:flex-col gap-2.5 shrink-0 pt-2 sm:pt-0">
                <button
                  onClick={() => onOpenMap(nextClass.room, nextClass.block)}
                  className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-bold text-xs transition shadow-glow-subtle flex items-center justify-center gap-2 cursor-pointer border border-orange-400/30"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Campus 3D Map</span>
                </button>

                <button
                  onClick={() => onNavigate('seating')}
                  className="py-2 px-3.5 rounded-xl bg-[#131A2D]/80 hover:bg-[#182138] text-slate-300 hover:text-white text-xs font-semibold transition border border-white/10 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Desk Allotment</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              </div>
            </div>

            {/* Integrated Hourly Daily Timetable Strip */}
            <div className="pt-5 border-t border-white/[0.08] relative z-10">
              <div className="flex items-center justify-between mb-3 text-xs">
                <span className="font-mono font-bold text-[10px] text-slate-500 uppercase tracking-wider">
                  Today's Period Progression
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  4 Scheduled Sessions
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {schedule.map((sch) => {
                  const isPast = sch.status === 'completed';
                  const isNext = sch.status === 'upcoming' && sch.countdownMinutes === 12;

                  return (
                    <div
                      key={sch.id}
                      className={`p-3.5 rounded-2xl border text-xs transition-all ${
                        isNext
                          ? 'bg-orange-500/10 border-orange-500/40 shadow-glow-subtle'
                          : isPast
                          ? 'bg-white/[0.02] border-white/[0.04] text-slate-400'
                          : 'bg-[#131A2D]/50 border-white/[0.08] text-slate-300 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                        <span>{sch.startTime}</span>
                        {isPast ? (
                          <span className="text-emerald-400 flex items-center gap-1 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Marked
                          </span>
                        ) : isNext ? (
                          <span className="text-orange-400 font-bold flex items-center gap-1">
                            In 12m
                          </span>
                        ) : (
                          <span className="text-slate-500">Upcoming</span>
                        )}
                      </div>
                      <p className="font-bold text-white truncate font-mono">{sch.courseCode}</p>
                      <p className="text-[11px] text-slate-400 truncate mt-0.5">{sch.block} • {sch.room}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* B. Statutory Attendance Calculator & Simulator */}
          <AttendanceCalculator subjects={attendance} />

        </div>

        {/* Right Secondary Cockpit (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Widget 1: Interactive Digital Pass Card Preview */}
          <div className="glass-panel rounded-3xl p-5 border border-white/[0.08] shadow-panel space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] text-xs font-mono">
              <span className="text-white font-bold flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-orange-400" />
                <span>Digital Smart Pass</span>
              </span>
              <span className="text-emerald-400 font-mono text-[10px] font-bold">Active</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#080B11]/80 border border-white/[0.08] flex items-center gap-3.5">
              {/* Mini QR box */}
              <div className="w-16 h-16 bg-white p-1 rounded-xl flex items-center justify-center shrink-0 shadow-sm relative overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
                  <rect x="4" y="4" width="28" height="28" stroke="#080B11" strokeWidth="4" fill="white" rx="3" />
                  <rect x="11" y="11" width="14" height="14" fill="#FF6B00" rx="2" />
                  <rect x="68" y="4" width="28" height="28" stroke="#080B11" strokeWidth="4" fill="white" rx="3" />
                  <rect x="75" y="11" width="14" height="14" fill="#080B11" rx="2" />
                  <rect x="4" y="68" width="28" height="28" stroke="#080B11" strokeWidth="4" fill="white" rx="3" />
                  <rect x="11" y="75" width="14" height="14" fill="#080B11" rx="2" />
                  <rect x="38" y="38" width="24" height="24" fill="#080B11" rx="3" />
                  <rect x="44" y="44" width="12" height="12" fill="#FF6B00" rx="2" />
                </svg>
              </div>

              <div className="min-w-0 flex-1 text-xs">
                <h4 className="font-bold text-white truncate">{student.name}</h4>
                <p className="text-[11px] font-mono text-orange-400 font-bold mt-0.5">Reg: {student.regNo}</p>
                <p className="text-[10px] text-slate-400 font-mono truncate mt-0.5">Turnstile: Block 34</p>
              </div>
            </div>

            <button
              onClick={onOpenDigitalId}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-bold text-xs transition shadow-glow-subtle flex items-center justify-center gap-1.5 cursor-pointer border border-orange-400/30"
            >
              <span>Expand 3D Digital ID</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Widget 2: Urgent Deliverables Watch */}
          <div className="glass-panel rounded-3xl p-5 border border-white/[0.08] shadow-panel space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] text-xs font-mono">
              <span className="text-white font-bold flex items-center gap-1.5">
                <CalendarClock className="w-4 h-4 text-orange-400" />
                <span>Urgent Deadlines</span>
              </span>
              <button
                onClick={() => onNavigate('deadlines')}
                className="text-[11px] text-orange-400 hover:text-orange-300 transition"
              >
                View all →
              </button>
            </div>

            <div className="space-y-3">
              {urgentDeadlines.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-[#080B11]/70 border border-white/[0.06] hover:border-orange-500/30 transition text-xs space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-orange-500/10 text-orange-400 font-bold border border-orange-500/20">
                      {item.platform}
                    </span>
                    <span className="text-[10px] font-mono text-rose-400 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
                      {item.relativeDue}
                    </span>
                  </div>

                  <p className="font-bold text-white group-hover:text-orange-400 transition leading-snug">
                    {item.title}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-[11px] font-mono text-slate-400">
                    <span>{item.courseCode}</span>
                    {item.workspaceTarget && (
                      <button
                        onClick={() => onNavigate(item.workspaceTarget!)}
                        className="text-orange-400 hover:text-orange-300 font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <span>Launch</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Widget 3: Academic Circulars & Notices Quick Strip */}
          <div className="glass-panel rounded-3xl p-5 border border-white/[0.08] shadow-panel space-y-3.5">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] text-xs font-mono">
              <span className="text-white font-bold flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-orange-400" />
                <span>Priority Circulars</span>
              </span>
              <button
                onClick={() => onNavigate('notices')}
                className="text-[11px] text-orange-400 hover:text-orange-300 transition"
              >
                Inbox →
              </button>
            </div>

            <div className="space-y-2.5">
              <div 
                onClick={() => onNavigate('seating')}
                className="p-3 rounded-2xl bg-[#080B11]/60 border border-white/[0.06] hover:border-orange-500/30 transition cursor-pointer text-xs space-y-1"
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span className="text-orange-400 font-bold">COE / Exams</span>
                  <span>Today</span>
                </div>
                <h4 className="font-bold text-white text-xs">
                  Mid-Term Seating Plan Released (Room 402)
                </h4>
                <p className="text-[11px] text-slate-400 line-clamp-1">
                  Desk C-14 allocated for MTH165 calculus exam.
                </p>
              </div>

              <div 
                onClick={() => onNavigate('neocolab')}
                className="p-3 rounded-2xl bg-[#080B11]/60 border border-white/[0.06] hover:border-orange-500/30 transition cursor-pointer text-xs space-y-1"
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span className="text-orange-400 font-bold">SCSE / Labs</span>
                  <span>Yesterday</span>
                </div>
                <h4 className="font-bold text-white text-xs">
                  CSE111 Lab 08 Test Cases Updated
                </h4>
                <p className="text-[11px] text-slate-400 line-clamp-1">
                  20 automated verification test cases synced on NeoColab.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
