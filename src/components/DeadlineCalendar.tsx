import React, { useState } from 'react';
import { 
  CalendarClock, 
  Clock, 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';
import { DeadlineItem, DeadlineFilter, ActiveScreen } from '../types';

interface DeadlineCalendarProps {
  deadlines: DeadlineItem[];
  onLaunchWorkspace: (target: ActiveScreen) => void;
}

export const DeadlineCalendar: React.FC<DeadlineCalendarProps> = ({
  deadlines,
  onLaunchWorkspace,
}) => {
  const [activeFilter, setActiveFilter] = useState<DeadlineFilter>('All');
  const filterOptions: DeadlineFilter[] = ['All', 'Urgent', 'Labs', 'Exams'];

  const filteredItems = deadlines.filter((item) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Urgent') return item.urgent;
    if (activeFilter === 'Labs') return item.category === 'Labs';
    if (activeFilter === 'Exams') return item.category === 'Exams';
    return true;
  });

  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-white/[0.08] shadow-panel">
      {/* Header and Filter Pills */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <span>Deadlines & Submissions</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Synchronized from NeoColab, OAS, MyClass, and UMS
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/[0.08] self-start sm:self-auto">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeFilter === filter
                  ? 'bg-orange-500/15 text-orange-400 border border-orange-500/30 shadow-glow-subtle'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Deadlines List */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs">
            No deadlines match the selected filter.
          </div>
        ) : (
          filteredItems.map((item) => {
            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl border bg-[#131A2D]/50 border-white/[0.08] hover:bg-[#182138]/70 hover:border-orange-500/30 transition-all duration-150 shadow-panel"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  {/* Left: Info */}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-orange-500/10 text-orange-400 font-bold border border-orange-500/20">
                        {item.platform}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-300">
                        {item.courseCode}
                      </span>
                      {item.urgent && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
                          Due Soon
                        </span>
                      )}
                    </div>

                    <h3 className="text-xs sm:text-sm font-bold text-white leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-[11px] text-slate-400 mt-1.5 flex items-center gap-1.5 font-medium font-mono">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>Due {item.dueDate} at {item.dueTime} <span className="text-orange-400">({item.relativeDue})</span></span>
                    </p>
                  </div>

                  {/* Right: Action */}
                  <div className="shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/[0.08]">
                    {item.workspaceTarget ? (
                      <button
                        onClick={() => onLaunchWorkspace(item.workspaceTarget!)}
                        className="w-full sm:w-auto px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white text-xs font-semibold transition shadow-glow-subtle flex items-center justify-center gap-1.5 cursor-pointer border border-orange-400/30"
                      >
                        <span>Open in {item.platform}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Recorded on UMS
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
