import React from 'react';
import { 
  Navigation, 
  MapPin, 
  Calendar, 
  Clock 
} from 'lucide-react';
import { mockSeatingPlan } from '../data/mockData';

interface SeatingPlanModalProps {
  onOpenMap: (room?: string, block?: string) => void;
  onClose?: () => void;
}

export const SeatingPlanModal: React.FC<SeatingPlanModalProps> = ({
  onOpenMap,
}) => {
  return (
    <div className="space-y-5 pb-20 lg:pb-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Mid-Term Examination Seating Allotment
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Verified hall and desk allotment for Autumn Term 2026
          </p>
        </div>

        <button
          onClick={() => onOpenMap(mockSeatingPlan.room, 'Block 34')}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer self-start sm:self-auto shadow-glow-subtle border border-orange-400/30"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>View on Campus Map</span>
        </button>
      </div>

      {/* Seating Details Card */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-white/[0.08] shadow-panel">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Details (5 cols) */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="p-4 rounded-2xl bg-[#131A2D]/60 border border-white/[0.08] space-y-2.5 text-xs shadow-panel">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Course Code</span>
                <span className="font-mono font-bold text-orange-400">{mockSeatingPlan.courseCode}</span>
              </div>
              <p className="font-bold text-white text-sm">
                {mockSeatingPlan.courseName}
              </p>

              <div className="pt-2.5 border-t border-white/[0.08] space-y-1.5 text-slate-300 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Date:</span>
                  <span className="font-medium text-white">{mockSeatingPlan.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Time:</span>
                  <span className="text-white">{mockSeatingPlan.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-sans">Reporting Time:</span>
                  <span className="text-orange-400 font-bold">{mockSeatingPlan.reportingTime}</span>
                </div>
              </div>
            </div>

            {/* Allocated Desk Card */}
            <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/30 shadow-glow-subtle">
              <span className="text-xs font-bold text-white block mb-2 font-mono uppercase tracking-wider">
                Your Allocated Examination Desk:
              </span>

              <div className="grid grid-cols-2 gap-2 text-center my-1.5 font-mono">
                <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                  <span className="text-[10px] text-slate-400 block font-sans">Row</span>
                  <span className="text-xl font-bold text-white">{mockSeatingPlan.row}</span>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-orange-500/30 shadow-glow-subtle">
                  <span className="text-[10px] text-orange-400 block font-sans">Desk</span>
                  <span className="text-xl font-bold text-orange-400">{mockSeatingPlan.desk}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 font-mono mt-2 text-center">
                Block 34 • Floor 4 • Room 402
              </p>
            </div>
          </div>

          {/* Right: Hall Blueprint (7 cols) */}
          <div className="lg:col-span-7 bg-[#0B0F19] rounded-2xl border border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between shadow-panel">
            <div>
              <div className="flex items-center justify-between mb-3 text-xs">
                <span className="font-bold text-white font-mono">ROOM 402 SEATING LAYOUT</span>
                <span className="text-[10px] text-slate-400 font-mono">Instructor Podium at North</span>
              </div>

              {/* Whiteboard */}
              <div className="w-full py-2 rounded-xl bg-black/50 border border-white/[0.06] text-center font-mono text-[10px] text-slate-400 mb-4 font-semibold tracking-wide">
                [ INSTRUCTOR PODIUM & MAIN ENTRANCE ]
              </div>

              {/* Desks Matrix */}
              <div className="space-y-2">
                {mockSeatingPlan.seatLayout.map((rowItem) => (
                  <div key={rowItem.row} className="flex items-center gap-2">
                    <span className="w-6 font-mono text-xs font-bold text-slate-500 text-center">
                      {rowItem.row}
                    </span>
                    <div className="grid grid-cols-6 gap-1.5 flex-1">
                      {rowItem.desks.map((desk) => {
                        const isStudentSeat = desk.includes('Shreyansh');
                        return (
                          <div
                            key={desk}
                            className={`p-2 rounded-xl text-center font-mono text-[10px] transition ${
                              isStudentSeat
                                ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold shadow-glow-amber border border-orange-400/40'
                                : 'bg-[#131A2D]/60 border border-white/[0.06] text-slate-400'
                            }`}
                          >
                            {isStudentSeat ? 'C-14 ★' : desk.split(' ')[0]}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/[0.06] text-[11px] text-slate-400 font-mono">
              Bring your University Digital ID QR pass for turnstile verification at building entry.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
