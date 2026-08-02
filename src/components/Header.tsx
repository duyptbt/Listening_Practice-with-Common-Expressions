import React from 'react';
import { Headphones, BookOpen, Key, FileText, Bookmark, Volume2, Settings, Award, Globe } from 'lucide-react';
import { AppMode } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  currentMode: AppMode;
  setMode: (mode: AppMode) => void;
  openSettings: () => void;
  totalAnswered: number;
  totalQuestions: number;
  totalCorrect: number;
  bookmarkedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentMode,
  setMode,
  openSettings,
  totalAnswered,
  totalQuestions,
  totalCorrect,
  bookmarkedCount
}) => {
  const { language, toggleLanguage, t } = useLanguage();
  const scorePercent = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  return (
    <header className="bg-white border-b-4 border-yellow-400 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 gap-4">
          
          {/* Logo & App Title */}
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-white text-xl shadow-md ring-4 ring-indigo-100">
              <Headphones className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight uppercase">
                  {t.appTitle} <span className="text-indigo-600">{t.appTitleHighlight}</span>
                </h1>
              </div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          {/* Badges, Language Switcher & Stats */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Language Switcher Button */}
            <button
              id="lang-toggle-btn"
              onClick={toggleLanguage}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-black bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-2 border-indigo-200 transition-all uppercase tracking-wider shadow-xs"
              title="Switch Language / Đổi ngôn ngữ"
            >
              <Globe className="h-4 w-4 text-indigo-600" />
              <span>{language === 'en' ? '🇻🇳 Vietnamese' : '🇬🇧 English'}</span>
            </button>

            <div className="flex items-center space-x-2 bg-emerald-50 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs font-black border border-emerald-200">
              <Award className="h-4 w-4 text-emerald-600" />
              <span>{t.scoreLabel} {totalCorrect} / {totalAnswered} ({scorePercent}%)</span>
            </div>

            <div className="px-3.5 py-1.5 bg-yellow-100 text-yellow-800 rounded-full text-xs font-black border border-yellow-200 uppercase">
              {t.practiceItemsBadge}
            </div>

            {/* Audio Settings Button */}
            <button
              id="audio-settings-btn"
              onClick={openSettings}
              className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all border border-slate-300 flex items-center space-x-1.5 text-xs font-bold"
              title={t.audioSettingsTitle}
            >
              <Volume2 className="h-4 w-4 text-indigo-600" />
              <Settings className="h-3.5 w-3.5 text-slate-500" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto no-scrollbar space-x-2 border-t border-slate-100 py-2 text-xs font-bold">
          <button
            id="nav-practice"
            onClick={() => setMode('practice')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-2xl transition-all whitespace-nowrap uppercase tracking-wider ${
              currentMode === 'practice'
                ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>{t.navPractice}</span>
          </button>

          <button
            id="nav-test"
            onClick={() => setMode('test')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-2xl transition-all whitespace-nowrap uppercase tracking-wider ${
              currentMode === 'test'
                ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Award className="h-4 w-4" />
            <span>{t.navTest}</span>
          </button>

          <button
            id="nav-answer-key"
            onClick={() => setMode('answer_key')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-2xl transition-all whitespace-nowrap uppercase tracking-wider ${
              currentMode === 'answer_key'
                ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Key className="h-4 w-4 text-yellow-300" />
            <span>{t.navAnswerKey}</span>
          </button>

          <button
            id="nav-scripts"
            onClick={() => setMode('scripts')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-2xl transition-all whitespace-nowrap uppercase tracking-wider ${
              currentMode === 'scripts'
                ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>{t.navScripts}</span>
          </button>

          <button
            id="nav-bookmarks"
            onClick={() => setMode('bookmarks')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-2xl transition-all whitespace-nowrap uppercase tracking-wider ${
              currentMode === 'bookmarks'
                ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Bookmark className="h-4 w-4 text-amber-300" />
            <span>{t.navBookmarks} ({bookmarkedCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
};
