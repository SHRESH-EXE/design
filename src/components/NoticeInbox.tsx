import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  Pin, 
  ChevronRight,
  FileText
} from 'lucide-react';
import { NoticeItem } from '../types';
import { NoticeDrawer } from './NoticeDrawer';

interface NoticeInboxProps {
  notices: NoticeItem[];
  onTogglePin: (id: string) => void;
  onToggleRead: (id: string) => void;
}

export const NoticeInbox: React.FC<NoticeInboxProps> = ({
  notices,
  onTogglePin,
  onToggleRead,
}) => {
  const [activeTab, setActiveTab] = useState<'urgent_academic' | 'general_events'>('urgent_academic');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);

  const filteredNotices = notices.filter(item => {
    const matchesTab = item.category === activeTab;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.aiSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  const urgentCount = notices.filter(n => n.category === 'urgent_academic' && !n.read).length;
  const eventsCount = notices.filter(n => n.category === 'general_events' && !n.read).length;

  return (
    <div className="space-y-5 pb-20 lg:pb-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Notices & Circulars
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Official university circulars and verified academic announcements
          </p>
        </div>
      </div>

      {/* Tabs and Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/[0.08] self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('urgent_academic')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-2 ${
              activeTab === 'urgent_academic'
                ? 'bg-orange-500/15 text-orange-400 border border-orange-500/30 shadow-glow-subtle'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>Academic & Exam Alerts</span>
            {urgentCount > 0 && (
              <span className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-mono ${
                activeTab === 'urgent_academic' ? 'bg-orange-500 text-white font-bold' : 'bg-orange-500/20 text-orange-400 font-bold'
              }`}>
                {urgentCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('general_events')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-2 ${
              activeTab === 'general_events'
                ? 'bg-orange-500/15 text-orange-400 border border-orange-500/30 shadow-glow-subtle'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>General & Campus</span>
            {eventsCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-white/10 text-[10px] text-slate-300 flex items-center justify-center font-mono font-bold">
                {eventsCount}
              </span>
            )}
          </button>
        </div>

        {/* Search */}
        <div className="relative sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search circulars..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-[#0F1523]/80 border border-white/[0.08] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 transition"
          />
        </div>
      </div>

      {/* Notices List */}
      <div className="space-y-3">
        {filteredNotices.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400 glass-panel rounded-2xl border border-white/10">
            No circulars match this view.
          </div>
        ) : (
          filteredNotices.map((notice) => {
            return (
              <div
                key={notice.id}
                onClick={() => setSelectedNotice(notice)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer group shadow-panel ${
                  !notice.read
                    ? 'bg-[#131A2D]/70 border-white/[0.12] hover:border-orange-500/40 hover:bg-[#182138]/80'
                    : 'bg-[#0F1523]/40 border-white/[0.05] hover:bg-[#131A2D]/60 opacity-80'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5 text-xs">
                      <span className="text-[10px] font-mono font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-md border border-orange-500/20">
                        {notice.department}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {notice.date}
                      </span>
                      {notice.pinned && (
                        <span className="text-[10px] text-orange-400 font-bold flex items-center gap-1">
                          <Pin className="w-3 h-3 fill-orange-400" /> Pinned
                        </span>
                      )}
                      {!notice.read && (
                        <span className="w-2 h-2 rounded-full bg-orange-500 ring-2 ring-[#080B11]" />
                      )}
                    </div>

                    <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-orange-400 transition">
                      {notice.title}
                    </h3>

                    <p className="text-xs text-slate-400 mt-1 line-clamp-1 leading-relaxed">
                      {notice.aiSummary}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onTogglePin(notice.id);
                      }}
                      className={`p-1.5 rounded-lg border transition ${
                        notice.pinned
                          ? 'bg-orange-500/20 text-orange-400 border-orange-500/30'
                          : 'bg-white/[0.05] text-slate-400 border-white/10 hover:text-white'
                      }`}
                      title="Pin notice"
                    >
                      <Pin className="w-3.5 h-3.5" />
                    </button>

                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-slate-300 transition" />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Reader Drawer */}
      <NoticeDrawer
        notice={selectedNotice}
        onClose={() => setSelectedNotice(null)}
        onTogglePin={(id) => {
          onTogglePin(id);
          if (selectedNotice && selectedNotice.id === id) {
            setSelectedNotice({ ...selectedNotice, pinned: !selectedNotice.pinned });
          }
        }}
        onToggleRead={(id) => {
          onToggleRead(id);
          if (selectedNotice && selectedNotice.id === id) {
            setSelectedNotice({ ...selectedNotice, read: !selectedNotice.read });
          }
        }}
      />
    </div>
  );
};
