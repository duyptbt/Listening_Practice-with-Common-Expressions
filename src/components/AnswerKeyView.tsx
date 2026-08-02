import React, { useState } from 'react';
import { Question, ExerciseId, TTSSettings } from '../types';
import { EXERCISES_META } from '../data/exercisesData';
import { ttsService } from '../services/ttsService';
import { Key, Search, Volume2, Sparkles, Filter, CheckCircle2, Bookmark, BookmarkCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getQuestionExplanation } from '../data/translations';

interface AnswerKeyViewProps {
  questions: Question[];
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  ttsSettings: TTSSettings;
}

export const AnswerKeyView: React.FC<AnswerKeyViewProps> = ({
  questions,
  bookmarks,
  onToggleBookmark,
  ttsSettings
}) => {
  const { language, t } = useLanguage();
  const [selectedExFilter, setSelectedExFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filteredQuestions = questions.filter((q) => {
    const matchesEx =
      selectedExFilter === 'all' ||
      (selectedExFilter === 'ex1_a' && q.exercise === 1 && q.part === 'A') ||
      (selectedExFilter === 'ex1_b' && q.exercise === 1 && q.part === 'B') ||
      (selectedExFilter === 'ex2' && q.exercise === 2) ||
      (selectedExFilter === 'ex3' && q.exercise === 3);

    const matchesSearch =
      searchQuery.trim() === '' ||
      q.targetWord.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.correctAnswerText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.script.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.detailedExplanation.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesEx && matchesSearch;
  });

  const handlePlayAudio = (q: Question) => {
    if (playingId === q.id) {
      ttsService.stop();
      setPlayingId(null);
      return;
    }

    ttsService.speak(
      q.script,
      ttsSettings,
      () => setPlayingId(q.id),
      () => setPlayingId(null),
      () => setPlayingId(null)
    );
  };

  return (
    <div className="bg-white rounded-3xl shadow-md border border-slate-200 p-6 sm:p-8">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b-2 border-slate-100 gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-black text-amber-600 mb-1 uppercase tracking-wider">
            <Key className="h-4 w-4 text-amber-500" />
            <span>{t.answerKeyTag}</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {t.answerKeyTitle}
          </h2>
          <p className="text-xs font-semibold text-slate-400 mt-0.5">
            {t.answerKeyDesc}
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 text-xs font-bold border-2 border-slate-200 rounded-2xl w-full sm:w-60 focus:outline-none focus:border-indigo-500 bg-slate-50"
            />
          </div>

          <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            <Filter className="h-4 w-4 text-slate-500 ml-2" />
            <select
              value={selectedExFilter}
              onChange={(e) => setSelectedExFilter(e.target.value)}
              className="text-xs font-black bg-transparent text-slate-800 focus:outline-none cursor-pointer pr-3"
            >
              <option value="all">{t.filterAll}</option>
              {EXERCISES_META.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  Ex {ex.number}{ex.part || ''}: {ex.subtitle} ({ex.questionCount})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Answer Key List */}
      <div className="divide-y-2 divide-slate-100 mt-4">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <p className="text-sm font-bold">{t.noResultsTitle}</p>
            <p className="text-xs font-semibold mt-1">{t.noResultsDesc}</p>
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const isBookmarked = bookmarks.includes(q.id);
            const isAudioPlaying = playingId === q.id;

            return (
              <div key={q.id} className="py-6 hover:bg-slate-50/80 transition-colors rounded-2xl px-3">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                  
                  {/* Left Column: Question Details */}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-slate-900 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                        Ex {q.exercise}{q.part || ''} · Q{q.questionNumber}
                      </span>
                      <span className="text-xs font-black text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200 font-mono">
                        "{q.targetWord}"
                      </span>
                      {q.homophoneOrAltWord && (
                        <span className="text-xs font-bold text-slate-400">
                          (vs "{q.homophoneOrAltWord}")
                        </span>
                      )}
                      {q.grammarCategory && (
                        <span className="text-[11px] font-black uppercase bg-slate-100 text-slate-600 px-3 py-1 rounded-full border border-slate-200 ml-auto lg:ml-0">
                          {q.grammarCategory}
                        </span>
                      )}
                    </div>

                    {/* Audio Script Quote */}
                    <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 text-xs text-slate-800 leading-relaxed flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-black text-slate-400 block uppercase tracking-wider mb-1">
                          {t.spokenScriptTag}
                        </span>
                        <p className="whitespace-pre-line text-slate-900 font-bold text-sm">
                          {q.script}
                        </p>
                      </div>

                      <button
                        onClick={() => handlePlayAudio(q)}
                        className={`p-2.5 rounded-xl transition-all shrink-0 flex items-center space-x-1.5 uppercase tracking-wider font-black ${
                          isAudioPlaying
                            ? 'bg-rose-600 text-white shadow-md ring-2 ring-rose-300'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                        }`}
                        title="Listen to Script Audio"
                      >
                        <Volume2 className="h-4 w-4" />
                        <span className="text-[10px]">
                          {isAudioPlaying ? t.playing : t.listen}
                        </span>
                      </button>
                    </div>

                    {/* Correct Answer Highlight Box */}
                    <div className="flex items-center space-x-3 text-xs">
                      <span className="font-black text-slate-700 uppercase tracking-wider">{t.correctKeyLabel}</span>
                      <span className="inline-flex items-center space-x-1.5 font-black text-emerald-900 bg-emerald-100 border-2 border-emerald-300 px-3 py-1.5 rounded-2xl">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span>{q.correctAnswerText}</span>
                      </span>
                    </div>

                    {/* Detailed Explanation */}
                    <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-4 text-xs text-slate-800">
                      <div className="flex items-center space-x-1.5 font-black text-yellow-900 mb-1.5 uppercase tracking-wider">
                        <Sparkles className="h-4 w-4 text-amber-600" />
                        <span>{t.explanationTag}</span>
                      </div>
                      <p className="leading-relaxed font-semibold">
                        {getQuestionExplanation(q, language)}
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Bookmark Quick Action */}
                  <div className="flex items-center space-x-2 shrink-0 self-end lg:self-start">
                    <button
                      onClick={() => onToggleBookmark(q.id)}
                      className={`px-3.5 py-2 rounded-2xl border-2 text-xs font-black transition-all flex items-center space-x-1.5 uppercase tracking-wider ${
                        isBookmarked
                          ? 'bg-amber-400 text-slate-900 border-amber-500 shadow-xs'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="h-4 w-4 text-slate-900 fill-slate-900" />
                      ) : (
                        <Bookmark className="h-4 w-4 text-slate-400" />
                      )}
                      <span>{isBookmarked ? t.saved : t.saveForReview}</span>
                    </button>
                  </div>

                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
