import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Navigation, 
  DoorOpen, 
  Clock,
  Layers,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { mockWayfindingSteps } from '../data/mockData';

interface BlockMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetRoom?: string;
  targetBlock?: string;
}

export const BlockMapModal: React.FC<BlockMapModalProps> = ({
  isOpen,
  onClose,
  targetRoom = 'Room 402',
  targetBlock = 'Block 34',
}) => {
  const [selectedFloor, setSelectedFloor] = useState<number>(4);
  const [activeStep, setActiveStep] = useState<number>(1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-4xl glass-panel rounded-3xl shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] border border-white/10 overflow-hidden flex flex-col my-auto max-h-[85vh] animate-in fade-in zoom-in-95">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-white/[0.08] bg-[#0F1523]/90 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center font-bold shadow-glow-subtle">
              <Navigation className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-bold text-white">
                  Campus Wayfinding & Directions
                </h2>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/30 font-bold">
                  {targetBlock} • {targetRoom}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Route from Boys Hostel 4 (BH-4) to Room 402 (School of Computer Science)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body: Blueprint + Turn-by-turn */}
        <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
          {/* Floor Blueprint (7 cols) */}
          <div className="lg:col-span-7 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-white/[0.08] flex flex-col justify-between bg-[#080B11]/70">
            {/* Floor Tabs */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 font-mono">
                <Layers className="w-3.5 h-3.5 text-orange-400" />
                Select Floor:
              </span>
              <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/[0.08]">
                {[4, 3, 2, 1, 0].map((floorNum) => (
                  <button
                    key={floorNum}
                    onClick={() => setSelectedFloor(floorNum)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer font-mono ${
                      selectedFloor === floorNum
                        ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-glow-subtle'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {floorNum === 0 ? 'G' : `F${floorNum}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Floor Schematic Plan */}
            <div className="bg-[#0B0F19] rounded-2xl border border-white/[0.08] p-4 flex flex-col justify-between aspect-[16/10] my-2 shadow-panel">
              <div className="flex items-center justify-between text-xs pb-2 border-b border-white/[0.06]">
                <span className="font-mono text-white font-bold">
                  BLOCK 34 — FLOOR {selectedFloor === 0 ? 'GROUND' : selectedFloor}
                </span>
                <span className="text-[11px] font-mono text-orange-400 font-semibold">
                  {selectedFloor === 4 ? 'Target: Room 402' : 'Academic Classrooms & Labs'}
                </span>
              </div>

              {/* Room Blocks Layout */}
              <div className="grid grid-cols-3 gap-2.5 my-auto">
                {/* West Wing */}
                <div className="rounded-xl bg-[#131A2D]/60 border border-white/[0.06] p-3 h-28 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block font-mono">West Wing</span>
                    <span className="text-xs font-bold text-slate-200 mt-1 block">
                      {selectedFloor === 4 ? 'Lecture 405' : 'Computer Lab'}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500">Restrooms</span>
                </div>

                {/* Central Lift & Stairs */}
                <div className="rounded-xl bg-orange-500/5 border border-dashed border-orange-500/25 p-3 h-28 flex flex-col items-center justify-between text-center">
                  <span className="text-[10px] uppercase font-bold text-orange-400 font-mono">Central Atrium</span>
                  <div className="px-2.5 py-1 rounded-lg bg-black/40 text-[11px] font-mono text-orange-400 border border-orange-500/30 font-bold">
                    Lift Bank B
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">Stairs • Water</span>
                </div>

                {/* East Wing (Target on Floor 4) */}
                <div className={`rounded-xl p-3 h-28 flex flex-col justify-between transition-all ${
                  selectedFloor === 4
                    ? 'bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-glow-amber border border-orange-400/40'
                    : 'bg-[#131A2D]/60 border border-white/[0.06]'
                }`}>
                  <div>
                    <span className={`text-[10px] uppercase font-bold block font-mono ${selectedFloor === 4 ? 'text-orange-100' : 'text-slate-500'}`}>
                      East Wing
                    </span>
                    <span className={`text-xs font-bold mt-1 block ${selectedFloor === 4 ? 'text-white' : 'text-slate-200'}`}>
                      {selectedFloor === 4 ? 'Room 402 ★' : 'Seminar Hall'}
                    </span>
                    {selectedFloor === 4 && (
                      <span className="text-[10px] text-orange-100 block">Maths Lecture</span>
                    )}
                  </div>
                  <span className={`text-[10px] ${selectedFloor === 4 ? 'text-orange-100 font-mono font-bold' : 'text-slate-500'}`}>
                    {selectedFloor === 4 ? 'Target Desk: C-14' : 'Classroom'}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-white/[0.06] font-mono">
                <span>Distance: ~450m from BH-4</span>
                <span className="font-semibold text-slate-300">Walking time: ~5-6 minutes</span>
              </div>
            </div>
          </div>

          {/* Turn-by-Turn Steps (5 cols) */}
          <div className="lg:col-span-5 p-4 sm:p-5 flex flex-col justify-between bg-[#0F1523]/80">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 font-mono">
                Walking Route Directions
              </h3>

              <div className="space-y-2.5">
                {mockWayfindingSteps.map((step) => {
                  const isCurrent = activeStep === step.step;

                  return (
                    <div
                      key={step.step}
                      onClick={() => {
                        setActiveStep(step.step);
                        if (step.step === 4) setSelectedFloor(4);
                      }}
                      className={`p-3 rounded-2xl border text-xs transition cursor-pointer ${
                        isCurrent
                          ? 'bg-orange-500/15 border-orange-500/40 text-white font-semibold shadow-glow-subtle'
                          : 'bg-[#131A2D]/60 border-white/[0.06] text-slate-300 hover:text-white hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[11px] font-bold shrink-0 font-mono ${
                          isCurrent ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white' : 'bg-black/40 text-slate-400 border border-white/10'
                        }`}>
                          {step.step}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="leading-snug">{step.instruction}</p>
                          <div className="flex items-center gap-3 mt-1.5 text-[10px] text-slate-400 font-mono">
                            <span>{step.distance}</span>
                            <span>•</span>
                            <span>{step.time}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-white/[0.08] mt-3 text-right">
              <button
                onClick={onClose}
                className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-xs font-semibold text-white transition cursor-pointer shadow-glow-subtle"
              >
                Close Map
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
