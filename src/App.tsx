import React, { useState } from 'react';
import { 
  mockStudent, 
  mockSchedule, 
  mockSubjectAttendance, 
  mockDeadlines, 
  mockNotices 
} from './data/mockData';
import { ActiveScreen, NoticeItem, DeadlineItem } from './types';
import { SSOLogin } from './components/SSOLogin';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { DashboardView } from './components/DashboardView';
import { NoticeInbox } from './components/NoticeInbox';
import { DeadlineCalendar } from './components/DeadlineCalendar';
import { NeoColabWorkspace } from './components/NeoColabWorkspace';
import { OASExamWorkspace } from './components/OASExamWorkspace';
import { DigitalIDModal } from './components/DigitalIDModal';
import { BlockMapModal } from './components/BlockMapModal';
import { PlatformStatusModal } from './components/PlatformStatusModal';
import { SeatingPlanModal } from './components/SeatingPlanModal';
import { ProfileView } from './components/ProfileView';
import { Cursor3DBackground } from './components/Cursor3DBackground';

export const App: React.FC = () => {
  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Active Screen & Navigation
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('dashboard');

  // Modals
  const [digitalIdOpen, setDigitalIdOpen] = useState<boolean>(false);
  const [platformStatusOpen, setPlatformStatusOpen] = useState<boolean>(false);
  const [blockMapState, setBlockMapState] = useState<{ isOpen: boolean; room?: string; block?: string }>({
    isOpen: false,
    room: 'Room 402',
    block: 'Block 34'
  });

  // Dynamic Data State
  const [notices, setNotices] = useState<NoticeItem[]>(mockNotices);
  const [deadlines] = useState<DeadlineItem[]>(mockDeadlines);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleTogglePinNotice = (noticeId: string) => {
    setNotices(prev => prev.map(n => {
      if (n.id === noticeId) {
        const nextPinned = !n.pinned;
        showToast(nextPinned ? `Notice pinned to Dashboard` : `Notice unpinned`);
        return { ...n, pinned: nextPinned };
      }
      return n;
    }));
  };

  const handleToggleReadNotice = (noticeId: string) => {
    setNotices(prev => prev.map(n => {
      if (n.id === noticeId) {
        const nextRead = !n.read;
        showToast(nextRead ? `Marked as read` : `Marked as unread`);
        return { ...n, read: nextRead };
      }
      return n;
    }));
  };

  const handleResetDemo = () => {
    setIsLoggedIn(false);
    setActiveScreen('dashboard');
    showToast("Signed out — Session reset");
  };

  const handleOpenMap = (room?: string, block?: string) => {
    setBlockMapState({
      isOpen: true,
      room: room || 'Room 402',
      block: block || 'Block 34'
    });
  };

  // Entry State (One-Tap SSO Screen)
  if (!isLoggedIn) {
    return (
      <SSOLogin
        student={mockStudent}
        onLoginSuccess={() => {
          setIsLoggedIn(true);
        }}
      />
    );
  }

  // Embedded workspaces
  if (activeScreen === 'neocolab') {
    return (
      <NeoColabWorkspace
        onBackToDashboard={() => setActiveScreen('dashboard')}
      />
    );
  }

  if (activeScreen === 'oas') {
    return (
      <OASExamWorkspace
        onBackToDashboard={() => setActiveScreen('dashboard')}
      />
    );
  }

  const unreadNoticesCount = notices.filter(n => !n.read).length;
  const urgentDeadlinesCount = deadlines.filter(d => d.urgent).length;

  return (
    <div className="min-h-screen bg-[#06080F] text-slate-100 flex flex-col relative overflow-hidden selection:bg-orange-500/25 selection:text-orange-200 font-sans">
      {/* Interactive 3D Cursor Background */}
      <Cursor3DBackground />

      {/* Glassmorphic Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 glass-panel px-4 py-2.5 rounded-2xl shadow-[0_0_25px_-4px_rgba(255,107,0,0.35)] text-slate-100 text-xs font-medium flex items-center gap-2.5 border border-white/10 animate-in fade-in slide-in-from-top-2">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navigation Bar */}
      <TopBar
        student={mockStudent}
        activeScreen={activeScreen}
        onNavigate={(screen) => setActiveScreen(screen)}
        onOpenDigitalId={() => setDigitalIdOpen(true)}
        onOpenPlatformStatus={() => setPlatformStatusOpen(true)}
        onResetDemo={handleResetDemo}
        unreadNoticesCount={unreadNoticesCount}
      />

      {/* Main Layout: Desktop Sidebar + Content Area */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto relative z-10">
        <Sidebar
          activeScreen={activeScreen}
          onNavigate={(screen) => setActiveScreen(screen)}
          unreadNoticesCount={unreadNoticesCount}
          urgentDeadlinesCount={urgentDeadlinesCount}
        />

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-7 min-w-0">
          {activeScreen === 'dashboard' && (
            <DashboardView
              student={mockStudent}
              schedule={mockSchedule}
              attendance={mockSubjectAttendance}
              deadlines={deadlines}
              onOpenMap={handleOpenMap}
              onOpenDigitalId={() => setDigitalIdOpen(true)}
              onNavigate={(screen) => setActiveScreen(screen)}
            />
          )}

          {activeScreen === 'deadlines' && (
            <div className="space-y-5 pb-20 lg:pb-8 max-w-5xl">
              <DeadlineCalendar
                deadlines={deadlines}
                onLaunchWorkspace={(target) => setActiveScreen(target)}
              />
            </div>
          )}

          {activeScreen === 'notices' && (
            <NoticeInbox
              notices={notices}
              onTogglePin={handleTogglePinNotice}
              onToggleRead={handleToggleReadNotice}
            />
          )}

          {activeScreen === 'seating' && (
            <SeatingPlanModal
              onOpenMap={handleOpenMap}
            />
          )}

          {activeScreen === 'profile' && (
            <ProfileView
              student={mockStudent}
              onResetDemo={handleResetDemo}
              onOpenDigitalId={() => setDigitalIdOpen(true)}
            />
          )}
        </main>
      </div>

      {/* Mobile Navigation Bar */}
      <MobileNav
        activeScreen={activeScreen}
        onNavigate={(screen) => setActiveScreen(screen)}
        onOpenDigitalId={() => setDigitalIdOpen(true)}
        unreadNoticesCount={unreadNoticesCount}
        urgentDeadlinesCount={urgentDeadlinesCount}
      />

      {/* Modals */}
      <DigitalIDModal
        isOpen={digitalIdOpen}
        onClose={() => setDigitalIdOpen(false)}
        student={mockStudent}
      />

      <BlockMapModal
        isOpen={blockMapState.isOpen}
        onClose={() => setBlockMapState({ ...blockMapState, isOpen: false })}
        targetRoom={blockMapState.room}
        targetBlock={blockMapState.block}
      />

      <PlatformStatusModal
        isOpen={platformStatusOpen}
        onClose={() => setPlatformStatusOpen(false)}
      />
    </div>
  );
};

export default App;
