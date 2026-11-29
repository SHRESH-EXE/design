"use client"

import React, { useState } from 'react';
import { 
  Fingerprint, 
  KeyRound, 
  GraduationCap, 
  RotateCcw,
  ArrowRight,
  Loader2,
  ShieldCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  Sparkles,
  Lock,
  Globe2,
  Cpu,
  Layers,
  ChevronRight,
  Check
} from 'lucide-react';
import { StudentProfile } from '../types';
import { GlassFold } from '@/components/ui/glass-fold';

interface SSOLoginProps {
  student: StudentProfile;
  onLoginSuccess: () => void;
}

export const SSOLogin: React.FC<SSOLoginProps> = ({ student, onLoginSuccess }) => {
  const [authStatus, setAuthStatus] = useState<'idle' | 'authenticating' | 'success'>('idle');
  const [authMethod, setAuthMethod] = useState<'biometric' | 'credentials'>('biometric');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [regInput, setRegInput] = useState(student.regNo);

  const handleBiometricAuth = () => {
    setAuthStatus('authenticating');
    setTimeout(() => {
      setAuthStatus('success');
      setTimeout(() => {
        onLoginSuccess();
      }, 400);
    }, 750);
  };

  const handleCredentialAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthStatus('authenticating');
    setTimeout(() => {
      setAuthStatus('success');
      setTimeout(() => {
        onLoginSuccess();
      }, 400);
    }, 650);
  };

  const handleResetDemoAccount = () => {
    setAuthStatus('idle');
    setRegInput('12604821');
    setPassword('••••••••••••');
  };

  const federatedServices = [
    { name: 'UMS', role: 'Academic Records & Fees' },
    { name: 'MyClass', role: 'LMS & Class Lectures' },
    { name: 'LPU Live', role: 'Campus Circulars' },
    { name: 'NeoColab', role: 'DSA & Coding IDE' },
    { name: 'OAS', role: 'Online Assessments' },
    { name: 'Seating', role: 'Exam Hall Allotment' },
    { name: 'Digital ID', role: 'Biometric Turnstile Pass' },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#06080F] text-slate-100 flex flex-col justify-between overflow-x-hidden selection:bg-orange-500/30 selection:text-orange-200 font-sans">
      {/* 3D WebGL Glass Fold Ambient Mesh */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <GlassFold 
          color1="#FF6B00" // Vibrant LPU amber-orange
          color2="#06080F" // Obsidian midnight canvas
          color3="#FFA34D" // Luminous lit crease rim
          speed={0.4}
          scale={1.2}
          noise={0.08}
          className="w-full h-full opacity-85" 
        />
        {/* Optical Glass Deep Vignette & Mesh Blur */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#06080F]/40 to-[#06080F]/95" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06080F] via-transparent to-[#06080F]/80" />
      </div>

      {/* Top University Identity Bar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-5 sm:py-6 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 flex items-center justify-center text-white font-bold shadow-[0_0_25px_-4px_rgba(255,107,0,0.45)] border border-orange-400/30">
            <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base sm:text-lg text-white tracking-tight">Lovely Professional University</span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-slate-600" />
              <span className="hidden sm:inline-block text-[11px] font-mono text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-full border border-orange-500/20 font-semibold">
                SCSE Portal
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              LPU <span className="text-orange-400 font-semibold">OneHub</span> • Unified Student Academic Operating System
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleResetDemoAccount}
            className="px-3.5 py-1.5 rounded-xl border border-white/10 bg-[#0F1523]/70 hover:bg-white/[0.08] text-xs font-mono text-slate-300 hover:text-white backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer shadow-panel"
            title="Reset to default demo account"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">Reset Account</span>
          </button>
        </div>
      </header>

      {/* Main Hero & Authentication Workspace */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 my-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: University Federation Story & Trust Architecture (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-mono font-medium shadow-glow-subtle">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Autumn Term 2026 Academic Session • Active</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                One Portal. <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500">Seven Campuses.</span> <br className="hidden sm:inline" />
                Zero Fragmented Logins.
              </h1>
              <p className="text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed">
                LPU OneHub unifies 7 isolated university systems into a single high-performance terminal. Access courses, exams, coding labs, attendance telemetry, and your turnstile passkey instantly.
              </p>
            </div>

            {/* 3 Core Pillars in Obsidian Glass */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              <div className="p-4 rounded-2xl bg-[#0F1523]/70 border border-white/[0.08] backdrop-blur-xl shadow-panel space-y-2">
                <div className="w-8 h-8 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400">
                  <Fingerprint className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-white">One-Tap Passkey</h3>
                <p className="text-[11px] text-slate-400 leading-normal">
                  Hardware-backed biometric SSO eliminates repetitive password prompts across college services.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0F1523]/70 border border-white/[0.08] backdrop-blur-xl shadow-panel space-y-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-white">75% Regulatory Engine</h3>
                <p className="text-[11px] text-slate-400 leading-normal">
                  Live lecture attendance calculator with "Can I Skip?" simulation to guarantee exam eligibility.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0F1523]/70 border border-white/[0.08] backdrop-blur-xl shadow-panel space-y-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Cpu className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-white">Embedded Workspaces</h3>
                <p className="text-[11px] text-slate-400 leading-normal">
                  Zero re-login into NeoColab compiler IDE and OAS proctored exams with instant cryptographic receipts.
                </p>
              </div>
            </div>

            {/* Federated Ecosystem Ribbon */}
            <div className="pt-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
                Connected University Portals
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {federatedServices.map((srv) => (
                  <div
                    key={srv.name}
                    className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/[0.06] text-slate-300 text-xs font-mono flex items-center gap-1.5 shadow-inner"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="font-semibold text-white">{srv.name}</span>
                    <span className="text-slate-500 text-[10px] hidden md:inline">({srv.role})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: The Executive Authentication Terminal (5 cols on lg) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md w-full">
              {/* Subtle ambient amber halo behind card */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-orange-500/30 via-amber-500/20 to-orange-600/30 blur-xl opacity-60 pointer-events-none" />

              <div className="relative glass-panel rounded-3xl p-6 sm:p-7 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border border-white/10 bg-[#0F1523]/85 backdrop-blur-2xl">
                {/* Terminal Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-400" />
                    <span className="text-xs font-bold text-white tracking-wide uppercase font-mono">
                      Student Access Terminal
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20 flex items-center gap-1">
                    <Lock className="w-2.5 h-2.5" /> FIDO2 / Passkey
                  </span>
                </div>

                {/* Verified Student Pass Preview */}
                <div className="p-4 rounded-2xl bg-[#131A2D]/80 border border-white/[0.08] mb-5 shadow-panel relative overflow-hidden group">
                  {/* Subtle holographic line */}
                  <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-orange-400/50 to-transparent" />

                  <div className="flex items-center gap-3.5">
                    <div className="relative">
                      <img
                        src={student.avatarUrl}
                        alt={student.name}
                        className="w-13 h-13 rounded-xl object-cover border border-white/15 shadow-sm"
                      />
                      <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#0F1523] flex items-center justify-center">
                        <Check className="w-2 h-2 text-white stroke-[3]" />
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <h2 className="text-sm font-bold text-white truncate">{student.name}</h2>
                        <span className="text-[10px] font-mono font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/25">
                          {student.section}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-slate-300 mt-0.5">
                        Reg: <span className="text-white font-semibold">{student.regNo}</span>
                      </p>
                      <p className="text-[11px] text-slate-400 truncate mt-0.5 font-sans">
                        {student.program}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Minimal Authentication Mode Switcher */}
                <div className="flex rounded-xl bg-black/40 p-1 mb-5 border border-white/[0.06] text-xs">
                  <button
                    onClick={() => setAuthMethod('biometric')}
                    className={`flex-1 py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      authMethod === 'biometric'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-glow-subtle'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Fingerprint className="w-4 h-4" />
                    <span>One-Tap Passkey</span>
                  </button>
                  <button
                    onClick={() => setAuthMethod('credentials')}
                    className={`flex-1 py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      authMethod === 'credentials'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-glow-subtle'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>UMS Password</span>
                  </button>
                </div>

                {/* Mode A: One-Tap Passkey Sign In */}
                {authMethod === 'biometric' ? (
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-black/30 border border-white/[0.06] text-center text-xs text-slate-400 leading-relaxed">
                      Authenticate with your verified device passkey to unlock courses, timetable, attendance, and connected exam portals.
                    </div>

                    <button
                      type="button"
                      onClick={handleBiometricAuth}
                      disabled={authStatus !== 'idle'}
                      className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 hover:from-orange-400 hover:to-amber-500 active:scale-[0.98] text-white font-bold text-sm transition-all shadow-glow-amber flex items-center justify-center gap-2.5 disabled:opacity-80 cursor-pointer border border-orange-400/40 relative overflow-hidden group"
                    >
                      {authStatus === 'authenticating' ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin text-white" />
                          <span>Verifying University Passkey...</span>
                        </>
                      ) : authStatus === 'success' ? (
                        <div className="flex items-center gap-2 text-white">
                          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                          <span>Authenticated — Entering OneHub...</span>
                        </div>
                      ) : (
                        <>
                          <Fingerprint className="w-5 h-5 transition-transform group-hover:scale-110 text-orange-200" />
                          <span>One-Tap Sign In with Passkey</span>
                          <ArrowRight className="w-4 h-4 ml-1 opacity-80 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-2 pt-1 text-[11px] text-slate-500 font-mono">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Encrypted 256-bit University Hardware Gateway</span>
                    </div>
                  </div>
                ) : (
                  /* Mode B: Traditional UMS Credentials */
                  <form onSubmit={handleCredentialAuth} className="space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 font-mono">
                        Registration Number
                      </label>
                      <input
                        type="text"
                        value={regInput}
                        onChange={(e) => setRegInput(e.target.value)}
                        placeholder="e.g. 12604821"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#080B11]/90 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition shadow-inner"
                        required
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-semibold text-slate-300 font-mono">
                          UMS Password
                        </label>
                        <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Use One-Tap Passkey to sign in directly without a password!"); }} className="text-[11px] text-orange-400 hover:text-orange-300">
                          Forgot password?
                        </a>
                      </div>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-[#080B11]/90 border border-white/10 text-white text-xs font-mono focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition shadow-inner"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authStatus !== 'idle'}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-white font-semibold text-xs transition shadow-glow-subtle flex items-center justify-center gap-1.5 cursor-pointer border border-orange-400/30"
                    >
                      {authStatus === 'authenticating' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Verifying Credentials...</span>
                        </>
                      ) : (
                        <>
                          <span>Sign In to Portal</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}

                {/* Bottom Trust Stamp */}
                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>Session: Active</span>
                  <button
                    onClick={handleResetDemoAccount}
                    className="text-orange-400 hover:text-orange-300 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Switch Profile</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Modern Institutional Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-5 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span>Lovely Professional University</span>
          <span>•</span>
          <span>Jalandhar - Delhi G.T. Road, Phagwara, Punjab 144411</span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="text-slate-400">NAAC A++ Accredited</span>
          <span>•</span>
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Zero-Trust Gateway Online
          </span>
        </div>
      </footer>
    </div>
  );
};
