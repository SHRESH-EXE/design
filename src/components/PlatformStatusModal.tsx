import React from 'react';
import { 
  X, 
  ShieldCheck, 
  CheckCircle2 
} from 'lucide-react';
import { mockPlatforms } from '../data/mockData';

interface PlatformStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PlatformStatusModal: React.FC<PlatformStatusModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-xl glass-panel rounded-3xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] border border-white/10 overflow-hidden bg-[#0F1523]/95 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="p-4 border-b border-white/[0.08] flex items-center justify-between bg-[#080B11]/90">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Federated University Infrastructure</h3>
              <p className="text-[11px] text-slate-400">7 systems synchronized via LPU OneHub SSO Gateway</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List */}
        <div className="p-4 space-y-2.5 max-h-[55vh] overflow-y-auto">
          {mockPlatforms.map((p) => (
            <div 
              key={p.id}
              className="p-3.5 rounded-2xl bg-[#131A2D]/60 border border-white/[0.08] flex items-center justify-between gap-3 text-xs shadow-panel"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white font-mono">{p.name}</span>
                  <span className="text-slate-400 truncate text-[11px]">• {p.fullName}</span>
                </div>
                <p className="text-slate-400 text-[11px] mt-0.5 truncate">{p.description}</p>
              </div>

              <div className="text-right shrink-0">
                <span className="text-emerald-400 text-[11px] font-semibold flex items-center gap-1 justify-end font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Synced
                </span>
                <span className="text-[10px] text-slate-500 font-mono block mt-0.5">{p.lastSync}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#080B11]/80 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
          <span className="font-mono text-[11px]">Hardware Token: 0x8F...4210</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-semibold text-xs transition shadow-glow-subtle"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
