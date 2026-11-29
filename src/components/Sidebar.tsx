import React from 'react';
import { 
  LayoutDashboard, 
  Bell, 
  CalendarClock, 
  Code2, 
  FileText, 
  MapPin, 
  ShieldCheck,
  Lock,
  Wifi
} from 'lucide-react';
import { ActiveScreen } from '../types';

interface SidebarProps {
  activeScreen: ActiveScreen;
  onNavigate: (screen: ActiveScreen) => void;
  unreadNoticesCount: number;
  urgentDeadlinesCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeScreen,
  onNavigate,
  unreadNoticesCount,
  urgentDeadlinesCount,
}) => {
  const mainNavItems = [
    {
      id: 'dashboard' as ActiveScreen,
      label: 'Overview',
      icon: LayoutDashboard,
    },
    {
      id: 'deadlines' as ActiveScreen,
      label: 'Deadlines',
      icon: CalendarClock,
      badge: urgentDeadlinesCount > 0 ? `${urgentDeadlinesCount}` : undefined,
      badgeColor: 'urgent',
    },
    {
      id: 'notices' as ActiveScreen,
      label: 'Priority Notices',
      icon: Bell,
      badge: unreadNoticesCount > 0 ? `${unreadNoticesCount}` : undefined,
      badgeColor: 'notices',
    },
    {
      id: 'seating' as ActiveScreen,
      label: 'Seating Allotment',
      icon: MapPin,
    }
  ];

  const workspaceNavItems = [
    {
      id: 'neocolab' as ActiveScreen,
      label: 'NeoColab IDE',
      icon: Code2,
      subtitle: 'C++ & DSA Compiler',
    },
    {
      id: 'oas' as ActiveScreen,
      label: 'OAS Online Exam',
      icon: FileText,
      subtitle: 'Proctored Assessments',
    }
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-white/[0.08] bg-[#06080F]/80 backdrop-blur-2xl p-4 shrink-0 select-none">
      {/* Group 1: Academic Management */}
      <div className="mb-6">
        <p className="px-3 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider mb-2.5">
          Academic Command
        </p>
        <div className="space-y-1">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-500/15 via-orange-500/10 to-transparent text-orange-400 font-bold border border-orange-500/30 shadow-[0_0_15px_-3px_rgba(255,107,0,0.2)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-orange-400' : 'text-slate-500'}`} />
                  <span className="truncate">{item.label}</span>
                </div>

                {item.badge && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold border ${
                    item.badgeColor === 'urgent'
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                      : 'bg-orange-500/20 text-orange-400 border-orange-500/30'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Group 2: Embedded Workspaces (Zero-Login) */}
      <div className="mb-6">
        <p className="px-3 text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center justify-between">
          <span>Connected Workspaces</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </p>
        <div className="space-y-1.5">
          {workspaceNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-500/15 via-orange-500/10 to-transparent text-orange-400 font-bold border border-orange-500/30 shadow-[0_0_15px_-3px_rgba(255,107,0,0.2)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-orange-400' : 'text-slate-500'}`} />
                  <div className="min-w-0">
                    <span className="truncate block font-semibold">{item.label}</span>
                    <span className="text-[10px] text-slate-500 block font-mono">{item.subtitle}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Institutional Hardware Clearance Card */}
      <div className="mt-auto p-4 rounded-2xl bg-[#0F1523]/80 border border-white/[0.08] shadow-panel space-y-2 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
        
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-emerald-400 font-mono font-bold text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>FIDO2 Session</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>

        <p className="text-[11px] text-slate-300 font-mono">
          Hardware Token Active
        </p>

        <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-slate-400 font-mono">
          <span>K23SE • Year 1</span>
          <span className="text-orange-400 font-semibold">SCSE Portal</span>
        </div>
      </div>
    </aside>
  );
};
