import React, { useState, useEffect } from 'react';
import { Question, TTSSettings } from '../types';
import { ttsService } from '../services/ttsService';
import {
  Volume2,
  VolumeX,
  Play,
  Square,
  CheckCircle2,
  XCircle,
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  HelpCircle,
  Zap
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPrompt, getQuestionExplanation } from '../data/translations';

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  userAnswer?: string;
  onSelectAnswer: (questionId: string, optionId: string) => void;
  onNext: () => void;
  onPrev: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (questionId: string) => void;
  ttsSettings: TTSSettings;
  onUpdateTTSSettings: (newSettings: Partial<TTSSettings>) => void;
  isTestMode?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  currentIndex,
  totalQuestions,
  userAnswer,
  onSelectAnswer,
  onNext,
  onPrev,
  isBookmarked,
  onToggleBookmark,
  ttsSettings,
  onUpdateTTSSettings,
  isTestMode = false
}) => {
  const { language, t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const isEx2A = question.exercise === 2 && question.part === 'A';

  // Stop TTS when question changes
  useEffect(() => {
    ttsService.stop();
    setIsPlaying(false);
    // Show explanation automatically if answered
    setShowExplanation(!!userAnswer);
  }, [question.id, userAnswer]);

  const handlePlayAudio = (rateMultiplier: number = ttsSettings.rate) => {
    if (isPlaying) {
      ttsService.stop();
      setIsPlaying(false);
      return;
    }

    const currentSettings = { ...ttsSettings, rate: rateMultiplier };

    ttsService.speak(
      question.script,
      currentSettings,
      () => setIsPlaying(true),
      () => setIsPlaying(false),
      () => setIsPlaying(false)
    );
  };

  const isAnswered = !!userAnswer;
  const isCorrect = isAnswered && userAnswer === question.correctAnswerId;

  return (
    <div className="bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden transition-all">
      {/* Top Banner & Question Header */}
      <div className="bg-slate-900 text-white p-6 border-b-4 border-yellow-400 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2.5">
            <span className="bg-indigo-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
              {t.questionNum} {currentIndex + 1} {t.of} {totalQuestions}
            </span>
            <span className="text-slate-300 text-xs font-bold uppercase tracking-wider">
              {question.exerciseTitle}
            </span>
          </div>
        </div>

        {/* Bookmark control */}
        <div className="flex items-center space-x-2.5 self-start sm:self-center">
          <button
            id={`bookmark-btn-${question.id}`}
            onClick={() => onToggleBookmark(question.id)}
            className={`px-4 py-2 rounded-2xl border-2 text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 ${
              isBookmarked
                ? 'bg-amber-400 text-slate-900 border-amber-500 hover:bg-amber-300 shadow-xs'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
            }`}
            title={t.saveForReview}
          >
            {isBookmarked ? (
              <>
                <BookmarkCheck className="h-4 w-4 text-slate-900 fill-slate-900" />
                <span>{t.saved}</span>
              </>
            ) : (
              <>
                <Bookmark className="h-4 w-4 text-slate-400" />
                <span>{t.saveForReview}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-6 sm:p-8">
        {/* Audio Player Deck */}
        <div className="bg-slate-50 border-2 border-indigo-100 rounded-2xl p-5 mb-8 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Play Button & Wave Animation */}
            <div className="flex items-center space-x-4">
              <button
                id={`play-audio-btn-${question.id}`}
                onClick={() => handlePlayAudio(ttsSettings.rate)}
                className={`h-14 w-14 rounded-2xl flex items-center justify-center transition-all shadow-md text-white font-bold ${
                  isPlaying
                    ? 'bg-rose-600 hover:bg-rose-700 ring-4 ring-rose-300 animate-pulse'
                    : 'bg-indigo-600 hover:bg-indigo-700 ring-4 ring-indigo-200 hover:scale-105'
                }`}
                title="Play Spoken Audio"
              >
                {isPlaying ? <Square className="h-6 w-6 fill-current" /> : <Play className="h-7 w-7 fill-current ml-0.5" />}
              </button>

              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-base font-black text-slate-800 tracking-tight">
                    {isPlaying ? t.nowPlaying : t.clickToListen}
                  </span>
                  {isPlaying && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black bg-rose-100 text-rose-700 uppercase tracking-widest animate-bounce">
                      AUDIO ACTIVE
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-slate-400 mt-0.5">
                  {t.listenCarefully}
                </p>
              </div>
            </div>

            {/* Speed selection buttons */}
            <div className="flex items-center space-x-1.5 self-start md:self-center bg-white p-2 rounded-2xl border border-slate-200">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider px-2">{t.speedLabel}</span>
              {[
                { label: '0.75x', rate: 0.75 },
                { label: '1.0x', rate: 1.0 },
                { label: '1.25x', rate: 1.25 }
              ].map((s) => (
                <button
                  key={s.rate}
                  onClick={() => {
                    onUpdateTTSSettings({ rate: s.rate });
                    if (isPlaying) {
                      handlePlayAudio(s.rate);
                    }
                  }}
                  className={`text-xs px-3 py-1.5 rounded-xl font-black transition-all ${
                    ttsSettings.rate === s.rate
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Phonetic Tip Badge if present */}
          {question.phoneticTip && (
            <div className="mt-4 pt-3 border-t border-slate-200 flex justify-end">
              <span className="text-[11px] font-bold font-mono text-slate-600 bg-yellow-100 px-2.5 py-1 rounded-lg border border-yellow-200">
                {question.phoneticTip}
              </span>
            </div>
          )}
        </div>

        {/* Question Prompt */}
        <div className="mb-6">
          <h3 className="text-lg font-black text-slate-900 mb-1 leading-snug">
            {getPrompt(question, language)}
          </h3>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            {t.selectOptionBelow}
          </p>
        </div>

        {/* Answer Options Grid */}
        <div className="space-y-3.5 mb-8">
          {question.options.map((option, idx) => {
            const isOptionSelected = userAnswer === option.id;
            let optionStyle = 'bg-white border-2 border-slate-200 text-slate-800 hover:border-indigo-400 hover:bg-slate-50';

            if (isAnswered) {
              if (option.isCorrect) {
                optionStyle = 'bg-emerald-50 border-2 border-emerald-500 text-emerald-950 font-bold shadow-xs';
              } else if (isOptionSelected && !option.isCorrect) {
                optionStyle = 'bg-rose-50 border-2 border-rose-400 text-rose-950 font-semibold';
              } else {
                optionStyle = 'bg-slate-50 border-2 border-slate-200 text-slate-400 opacity-60';
              }
            } else if (isOptionSelected) {
              optionStyle = 'bg-indigo-50 border-2 border-indigo-600 text-indigo-950 font-bold shadow-xs';
            }

            return (
              <button
                key={option.id}
                id={`option-${question.id}-${option.id}`}
                onClick={() => {
                  onSelectAnswer(question.id, option.id);
                  setShowExplanation(true);
                }}
                className={`w-full text-left p-5 rounded-2xl transition-all flex items-start justify-between space-x-4 ${optionStyle}`}
              >
                <div className="flex items-start space-x-3.5">
                  <span
                    className={`h-8 w-8 rounded-xl text-xs font-black flex items-center justify-center shrink-0 mt-0.5 ${
                      isAnswered && option.isCorrect
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : isAnswered && isOptionSelected && !option.isCorrect
                        ? 'bg-rose-600 text-white shadow-xs'
                        : isOptionSelected
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 border border-slate-300'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <div>
                    <span className="text-base font-bold tracking-tight block">
                      {option.text}
                    </span>
                    {option.explanationNote && isAnswered && !isTestMode && (
                      <p className="text-xs font-semibold text-slate-500 mt-1">
                        {option.explanationNote}
                      </p>
                    )}
                  </div>
                </div>

                {/* Status Icon */}
                {isAnswered && option.isCorrect && (
                  <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
                )}
                {isAnswered && isOptionSelected && !option.isCorrect && (
                  <XCircle className="h-6 w-6 text-rose-600 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation Card (Reveals on answer selection in practice mode, hidden in timed test mode) */}
        {showExplanation && !isTestMode && (
          <div
            className={`p-6 rounded-3xl border-2 mb-8 animate-fadeIn ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-300'
                : 'bg-indigo-50 border-indigo-200'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Sparkles className={`h-5 w-5 ${isCorrect ? 'text-emerald-600' : 'text-indigo-600'}`} />
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                  {t.detailedExplanationHeader}
                </h4>
              </div>
              <span className="text-[11px] font-black px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 uppercase">
                {question.grammarCategory || t.grammarCategoryFallback}
              </span>
            </div>

            <p className="text-sm text-slate-800 font-semibold leading-relaxed mb-4">
              {getQuestionExplanation(question, language)}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200 text-xs font-bold">
              <span className="text-slate-600">{t.correctAnswerLabel}</span>
              <span className="font-black text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                {question.correctAnswerText}
              </span>
              {question.phoneticTip && (
                <span className="text-slate-500 font-mono font-bold ml-auto">
                  {t.pronunciationLabel} {question.phoneticTip}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Card Footer Navigation */}
        <div className="flex items-center justify-between pt-6 border-t-2 border-slate-100">
          <button
            id="prev-question-btn"
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="flex items-center space-x-2 text-xs font-black px-5 py-3 rounded-2xl border-2 border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all uppercase tracking-wider"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>{t.previous}</span>
          </button>

          <div className="text-xs font-bold text-slate-400 hidden sm:block uppercase tracking-wider">
            {isAnswered ? (
              <span className="text-emerald-600 font-black flex items-center space-x-1">
                <CheckCircle2 className="h-4 w-4 inline" />
                <span>{t.answerRecorded}</span>
              </span>
            ) : (
              <span>{t.selectOptionToViewKey}</span>
            )}
          </div>

          <button
            id="next-question-btn"
            onClick={onNext}
            disabled={currentIndex === totalQuestions - 1}
            className="flex items-center space-x-2 text-xs font-black px-6 py-3 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed shadow-md transition-all uppercase tracking-wider"
          >
            <span>{t.nextQuestion}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
