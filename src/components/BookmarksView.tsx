import React from 'react';
import { Question, TTSSettings } from '../types';
import { QuestionCard } from './QuestionCard';
import { Bookmark, Sparkles, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BookmarksViewProps {
  questions: Question[];
  bookmarks: string[];
  userAnswers: Record<string, string>;
  onSelectAnswer: (questionId: string, optionId: string) => void;
  onToggleBookmark: (id: string) => void;
  ttsSettings: TTSSettings;
  onUpdateTTSSettings: (newSettings: Partial<TTSSettings>) => void;
}

export const BookmarksView: React.FC<BookmarksViewProps> = ({
  questions,
  bookmarks,
  userAnswers,
  onSelectAnswer,
  onToggleBookmark,
  ttsSettings,
  onUpdateTTSSettings
}) => {
  const { t } = useLanguage();
  const bookmarkedQuestions = questions.filter((q) => bookmarks.includes(q.id));

  if (bookmarkedQuestions.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-md border border-slate-200 p-12 text-center">
        <div className="h-16 w-16 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center mx-auto mb-4 border-2 border-yellow-300">
          <Bookmark className="h-8 w-8 fill-yellow-500" />
        </div>
        <h3 className="text-xl font-black text-slate-800 mb-1 uppercase tracking-tight">
          {t.noBookmarksTitle}
        </h3>
        <p className="text-xs font-semibold text-slate-400 max-w-md mx-auto">
          {t.noBookmarksDesc}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl shadow-md border border-slate-200 p-6 sm:p-8 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-black text-amber-600 mb-1 uppercase tracking-wider">
            <Bookmark className="h-4 w-4 fill-amber-500 text-amber-500" />
            <span>{t.vaultTag}</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {t.vaultTitle} ({bookmarkedQuestions.length})
          </h2>
          <p className="text-xs font-semibold text-slate-400 mt-0.5">
            {t.vaultDesc}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {bookmarkedQuestions.map((q, idx) => (
          <QuestionCard
            key={q.id}
            question={q}
            currentIndex={idx}
            totalQuestions={bookmarkedQuestions.length}
            userAnswer={userAnswers[q.id]}
            onSelectAnswer={onSelectAnswer}
            onNext={() => {}}
            onPrev={() => {}}
            isBookmarked={true}
            onToggleBookmark={onToggleBookmark}
            ttsSettings={ttsSettings}
            onUpdateTTSSettings={onUpdateTTSSettings}
          />
        ))}
      </div>
    </div>
  );
};
