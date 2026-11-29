import React from 'react';
import { 
  X, 
  Pin, 
  CheckCircle2, 
  Calendar, 
  Building2
} from 'lucide-react';
import { NoticeItem } from '../types';

interface NoticeDrawerProps {
  notice: NoticeItem | null;
  onClose: () => void;
  onTogglePin: (id: string) => void;
  onToggleRead: (id: string) => void;
}

export const NoticeDrawer: React.FC<NoticeDrawerProps> = ({
  notice,
  onClose,
  onTogglePin,
  onToggleRead,
}) => {
  if (!notice) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex justify-end">
      <div 
        className="w-full max-w-lg glass-panel border-l border-white/10 h-full flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.95)] overflow-y-auto bg-[#0F1523]/95 backdrop-blur-2xl animate-in slide-in-from-right duration-200"
      >
        {/* Top Header */}
        <div className="p-4 border-b border-white/[0.08] bg-[#080B11]/90 flex items-center justify-between sticky top-0 z-10 backdrop-blur-xl">
          <span className="text-xs font-mono text-orange-400 font-semibold">{notice.referenceNo}</span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onTogglePin(notice.id)}
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                notice.pinned
                  ? 'bg-orange-500/20 text-orange-400 border-orange-500/30'
                  : 'bg-white/[0.05] text-slate-400 border-white/10 hover:text-white'
              }`}
              title="Pin notice"
            >
              <Pin className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notice Body */}
        <div className="p-5 space-y-4 flex-1">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
              {notice.title}
            </h2>
            <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                <Building2 className="w-3.5 h-3.5 text-orange-400" />
                {notice.department}
              </span>
              <span>•</span>
              <span className="font-mono text-slate-400">
                {notice.date}
              </span>
            </div>
          </div>

          {/* Summary Box */}
          <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/25 text-xs text-orange-200 leading-relaxed shadow-glow-subtle">
            <span className="font-bold text-orange-300 block mb-1 font-mono uppercase tracking-wider text-[10px]">
              Executive Summary:
            </span>
            {notice.aiSummary}
          </div>

          {/* Official Full Circular Body */}
          <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.08] font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed shadow-panel">
            {notice.fullBody}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/[0.08] bg-[#080B11]/90 sticky bottom-0 flex items-center justify-between gap-3 backdrop-blur-xl">
          <button
            onClick={() => onToggleRead(notice.id)}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold border transition flex items-center justify-center gap-1.5 cursor-pointer ${
              notice.read
                ? 'bg-white/[0.05] text-slate-300 border-white/10 hover:bg-white/10'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white border-transparent shadow-sm'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{notice.read ? 'Mark as Unread' : 'Mark as Read'}</span>
          </button>

          <button
            onClick={() => onTogglePin(notice.id)}
            className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-glow-subtle"
          >
            <Pin className="w-3.5 h-3.5" />
            <span>{notice.pinned ? 'Unpin' : 'Pin to Dashboard'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
