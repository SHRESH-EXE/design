import React from 'react';
import { 
  LayoutDashboard, 
  CalendarClock, 
  Bell, 
  Code2, 
  QrCode
} from 'lucide-react';
import { ActiveScreen } from '../types';

interface MobileNavProps {
  activeScreen: ActiveScreen;
  onNavigate: (screen: ActiveScreen) => void;
  onOpenDigitalId: () => void;
  unreadNoticesCount: number;
  urgentDeadlinesCount: number;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  activeScreen,
  onNavigate,
  onOpenDigitalId,
  unreadNoticesCount,
  urgentDeadlinesCount,
}) => {
  const items = [
    {
      id: 'dashboard' as ActiveScreen,
      label: 'Overview',
      icon: LayoutDashboard,
    },
    {
      id: 'deadlines' as ActiveScreen,
      label: 'Deadlines',
      icon: CalendarClock,
      badge: urgentDeadlinesCount > 0 ? urgentDeadlinesCount : undefined,
    },
    {
      id: 'digitalid' as const,
      label: 'ID Pass',
      icon: QrCode,
      isAction: true,
    },
    {
      id: 'neocolab' as ActiveScreen,
      label: 'NeoColab',
      icon: Code2,
    },
    {
      id: 'notices' as ActiveScreen,
      label: 'Notices',
      icon: Bell,
      badge: unreadNoticesCount > 0 ? unreadNoticesCount : undefined,
    },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#080B11]/95 backdrop-blur-xl border-t border-white/[0.08] px-3 py-2 shadow-[0_-8px_25px_-5px_rgba(0,0,0,0.7)]">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;

          if (item.isAction) {
            return (
              <button
                key="digital-id"
                onClick={onOpenDigitalId}
                className="flex flex-col items-center justify-center text-xs text-orange-400 font-medium cursor-pointer group"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white shadow-glow-subtle border border-orange-400/40 group-active:scale-95 transition">
                  <QrCode className="w-4 h-4" />
                </div>
                <span className="text-[10px] mt-1 font-semibold">{item.label}</span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as ActiveScreen)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 text-xs transition cursor-pointer ${
                isActive ? 'text-orange-400 font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <div className="relative">
                <Icon className="w-4 h-4" />
                {item.badge && (
                  <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-orange-500 ring-2 ring-[#080B11]" />
                )}
              </div>
              <span className="text-[10px] mt-1">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
