import React, { useState, useEffect } from 'react';
import { 
  X, 
  Building2, 
  BookOpen, 
  DoorOpen, 
  CheckCircle2, 
  ShieldCheck,
  GraduationCap,
  Wifi,
  Sparkles,
  RefreshCw,
  QrCode
} from 'lucide-react';
import { StudentProfile } from '../types';

interface DigitalIDModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentProfile;
}

export const DigitalIDModal: React.FC<DigitalIDModalProps> = ({
  isOpen,
  onClose,
  student,
}) => {
  const [activePass, setActivePass] = useState<'lab' | 'library' | 'hostel'>('lab');
  const [currentTime, setCurrentTime] = useState<string>('');
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0, sheenX: 50, sheenY: 50 });

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * -9;
    const ry = ((x - cx) / cx) * 9;
    const sheenX = (x / rect.width) * 100;
    const sheenY = (y / rect.height) * 100;
    setCardTilt({ rx, ry, sheenX, sheenY });
  };

  const handleCardMouseLeave = () => {
    setCardTilt({ rx: 0, ry: 0, sheenX: 50, sheenY: 50 });
  };

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!isOpen) return null;

  const clearanceConfigs = {
    lab: {
      location: 'Block 34 • CSE Department Labs',
      gate: 'Turnstile Terminal #04 (East Wing)',
      accessLevel: 'Full Access (Computer Science Core)',
      badge: 'Lab Clearance'
    },
    library: {
      location: 'Central University Library (Block 36)',
      gate: 'Turnstile Gates A1–A4 (Ground Floor)',
      accessLevel: '24/7 Digital & Physical Stacks Access',
      badge: 'Library Clearance'
    },
    hostel: {
      location: 'Boys Hostel 4 (BH-4) • Wing C',
      gate: 'Main Turnstile Gate North',
      accessLevel: 'Resident Pass • Room 312 Clearance',
      badge: 'Hostel Gate Clearance'
    }
  };

  const currentClearance = clearanceConfigs[activePass];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-md glass-panel rounded-3xl shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95)] border border-white/10 overflow-hidden my-auto animate-in fade-in zoom-in-95">
        
        {/* Terminal Header */}
        <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between bg-[#0F1523]/95">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white shadow-glow-subtle border border-orange-400/30">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-white tracking-wide uppercase font-mono">
                LPU Smart Digital Pass
              </h3>
              <p className="text-[10px] text-slate-400 font-mono">
                Hardware Cryptographic Turnstile Token
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.08] transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Turnstile Access Segmented Selector */}
        <div className="p-3.5 bg-[#080B11]/80 border-b border-white/[0.08]">
          <div className="grid grid-cols-3 gap-1.5 bg-black/50 p-1 rounded-xl border border-white/[0.06] text-xs font-mono">
            <button
              onClick={() => setActivePass('lab')}
              className={`py-2 rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activePass === 'lab'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-glow-subtle'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>CSE Lab</span>
            </button>
            <button
              onClick={() => setActivePass('library')}
              className={`py-2 rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activePass === 'library'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-glow-subtle'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Library</span>
            </button>
            <button
              onClick={() => setActivePass('hostel')}
              className={`py-2 rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activePass === 'hostel'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-glow-subtle'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <DoorOpen className="w-3.5 h-3.5" />
              <span>Hostel</span>
            </button>
          </div>
        </div>

        {/* Executive Physical Card with 3D Specular Tilt */}
        <div className="p-5 sm:p-6" style={{ perspective: '1000px' }}>
          <div 
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            style={{
              transform: `rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
              transformStyle: 'preserve-3d',
              transition: cardTilt.rx === 0 ? 'transform 0.4s ease-out' : 'transform 0.05s ease-out'
            }}
            className="rounded-3xl bg-gradient-to-br from-[#1A253D] via-[#101728] to-[#0A0E18] border border-white/15 p-5 shadow-[0_20px_45px_-12px_rgba(0,0,0,0.9)] relative cursor-pointer overflow-hidden group select-none"
          >
            {/* Dynamic Specular Sheen Effect */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-60"
              style={{
                background: `radial-gradient(circle at ${cardTilt.sheenX}% ${cardTilt.sheenY}%, rgba(255, 255, 255, 0.4) 0%, rgba(255, 107, 0, 0.15) 30%, transparent 70%)`
              }}
            />

            {/* University Gold & Amber Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-white/10 relative z-10">
              <div>
                <span className="text-[11px] font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-400 tracking-wider uppercase block font-sans">
                  Lovely Professional University
                </span>
                <span className="text-[10px] text-slate-400 font-mono tracking-tight">
                  Office of Academic & Campus Security
                </span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold">
                <Wifi className="w-2.5 h-2.5 animate-pulse text-emerald-400" />
                <span>NFC Active</span>
              </div>
            </div>

            {/* Smart EMV Chip & Student Details */}
            <div className="flex items-start gap-4 my-4 relative z-10">
              <div className="relative shrink-0">
                <img
                  src={student.avatarUrl}
                  alt={student.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-white/20 shadow-md"
                />
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#101728] flex items-center justify-center">
                  <CheckCircle2 className="w-2.5 h-2.5 text-white" />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-sm font-extrabold text-white truncate tracking-tight">
                    {student.name}
                  </h4>
                  <span className="text-[10px] font-mono font-bold text-orange-400 bg-orange-500/15 px-2 py-0.5 rounded-md border border-orange-500/30">
                    {student.section}
                  </span>
                </div>
                <p className="text-xs font-mono text-orange-300 font-bold mt-0.5">
                  Reg ID: {student.regNo}
                </p>
                <p className="text-[11px] text-slate-300 font-mono">
                  Roll: {student.rollNo} • Autumn 2026
                </p>
                <p className="text-[10px] text-slate-400 truncate mt-0.5 font-sans">
                  {student.program}
                </p>
              </div>
            </div>

            {/* High-Contrast Scannable QR Matrix with Animated Anti-Spoof Radar */}
            <div className="my-3 p-3.5 rounded-2xl bg-black/50 border border-white/10 text-center flex flex-col items-center justify-center shadow-panel relative z-10">
              <div className="w-36 h-36 flex items-center justify-center p-2 bg-white rounded-xl shadow-md relative overflow-hidden">
                {/* Clean Precision QR Vector */}
                <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
                  {/* Outer corner markers */}
                  <rect x="4" y="4" width="28" height="28" stroke="#080B11" strokeWidth="4" fill="white" rx="3" />
                  <rect x="11" y="11" width="14" height="14" fill="#FF6B00" rx="2" />
                  
                  <rect x="68" y="4" width="28" height="28" stroke="#080B11" strokeWidth="4" fill="white" rx="3" />
                  <rect x="75" y="11" width="14" height="14" fill="#080B11" rx="2" />
                  
                  <rect x="4" y="68" width="28" height="28" stroke="#080B11" strokeWidth="4" fill="white" rx="3" />
                  <rect x="11" y="75" width="14" height="14" fill="#080B11" rx="2" />
                  
                  {/* Precise Matrix Bitfield */}
                  <rect x="36" y="8" width="6" height="6" fill="#080B11" rx="1" />
                  <rect x="46" y="8" width="6" height="6" fill="#FF6B00" rx="1" />
                  <rect x="56" y="8" width="6" height="6" fill="#080B11" rx="1" />

                  <rect x="36" y="20" width="6" height="6" fill="#080B11" rx="1" />
                  <rect x="46" y="24" width="6" height="6" fill="#080B11" rx="1" />
                  <rect x="56" y="20" width="6" height="6" fill="#FF6B00" rx="1" />

                  <rect x="8" y="38" width="6" height="6" fill="#080B11" rx="1" />
                  <rect x="20" y="38" width="6" height="6" fill="#FF6B00" rx="1" />
                  <rect x="38" y="38" width="24" height="24" fill="#080B11" rx="3" />
                  <rect x="44" y="44" width="12" height="12" fill="#FF6B00" rx="2" />

                  <rect x="68" y="38" width="6" height="6" fill="#080B11" rx="1" />
                  <rect x="80" y="38" width="6" height="6" fill="#FF6B00" rx="1" />

                  <rect x="36" y="70" width="6" height="6" fill="#080B11" rx="1" />
                  <rect x="46" y="76" width="6" height="6" fill="#FF6B00" rx="1" />
                  <rect x="56" y="70" width="6" height="6" fill="#080B11" rx="1" />
                  <rect x="68" y="78" width="6" height="6" fill="#080B11" rx="1" />
                  <rect x="80" y="78" width="6" height="6" fill="#FF6B00" rx="1" />
                </svg>

                {/* Animated Horizontal Laser Scanline */}
                <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-orange-500 to-transparent shadow-[0_0_8px_rgba(255,107,0,0.8)] animate-bounce" />
              </div>

              {/* Dynamic Anti-Spoof Live Clock */}
              <div className="mt-2.5 text-[11px] font-mono text-orange-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Anti-Screenshot Ticker: {currentTime}</span>
              </div>
            </div>

            {/* Turnstile Access Clearance Strip */}
            <div className="pt-2.5 border-t border-white/10 space-y-1 relative z-10 text-[11px] font-mono">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Target Facility:</span>
                <span className="font-bold text-white flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {currentClearance.location}
                </span>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>Gate Point:</span>
                <span className="text-orange-300 font-medium">{currentClearance.gate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#080B11]/90 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Encrypted Token ID: 0x8F9B...4210</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-semibold text-xs transition cursor-pointer shadow-glow-subtle"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
