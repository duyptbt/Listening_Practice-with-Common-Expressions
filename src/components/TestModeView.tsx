import React, { useState, useEffect } from 'react';
import { Question, TTSSettings, ExerciseId } from '../types';
import { QuestionCard } from './QuestionCard';
import { EXERCISES_META } from '../data/exercisesData';
import { Award, CheckCircle2, RotateCcw, AlertCircle, ArrowRight, Key, Sparkles, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TestModeViewProps {
  questions: Question[];
  activeExerciseId: ExerciseId;
  onSelectExercise: (id: ExerciseId) => void;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  ttsSettings: TTSSettings;
  onUpdateTTSSettings: (newSettings: Partial<TTSSettings>) => void;
  onViewAnswerKey: () => void;
}

export const TestModeView: React.FC<TestModeViewProps> = ({
  questions,
  activeExerciseId,
  onSelectExercise,
  bookmarks,
  onToggleBookmark,
  ttsSettings,
  onUpdateTTSSettings,
  onViewAnswerKey
}) => {
  const { language, t } = useLanguage();
  const currentExMeta = EXERCISES_META.find((e) => e.id === activeExerciseId)!;
  const exQuestions = questions.filter((q) => q.exercise === currentExMeta.number && (currentExMeta.part ? q.part === currentExMeta.part : true));

  const [testAnswers, setTestAnswers] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Overall Quiz Timer State
  const [quizTimerSeconds, setQuizTimerSeconds] = useState(0);
  const [isQuizTimerRunning, setIsQuizTimerRunning] = useState(true);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isQuizTimerRunning && !isSubmitted) {
      interval = setInterval(() => {
        setQuizTimerSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isQuizTimerRunning, isSubmitted]);

  useEffect(() => {
    setQuizTimerSeconds(0);
    setIsQuizTimerRunning(true);
    setTestAnswers({});
    setCurrentIndex(0);
    setIsSubmitted(false);
  }, [activeExerciseId]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (qId: string, optId: string) => {
    if (isSubmitted) return;
    setTestAnswers((prev) => ({ ...prev, [qId]: optId }));
  };

  const handleResetTest = () => {
    setTestAnswers({});
    setCurrentIndex(0);
    setIsSubmitted(false);
    setQuizTimerSeconds(0);
    setIsQuizTimerRunning(true);
  };

  const handleFinishQuiz = () => {
    setIsSubmitted(true);
    setIsQuizTimerRunning(false);
  };

  const currentQuestion = exQuestions[currentIndex];
  const answeredCount = Object.keys(testAnswers).length;
  const correctCount = exQuestions.filter((q) => testAnswers[q.id] === q.correctAnswerId).length;
  const scorePercent = exQuestions.length > 0 ? Math.round((correctCount / exQuestions.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Test Banner Header */}
      <div className="bg-slate-900 text-white rounded-3xl shadow-md border-b-4 border-yellow-400 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-black text-amber-400 mb-1 uppercase tracking-wider">
            <Award className="h-4 w-4 text-amber-400" />
            <span>{t.testBannerTag}</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            {currentExMeta.title} ({exQuestions.length} {t.questionsCount})
          </h2>
          <p className="text-xs font-semibold text-slate-300 mt-0.5">
            {t.testBannerDesc}
          </p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Quiz Timer Badge */}
          <div className="flex items-center space-x-2 bg-slate-800 text-amber-400 px-4 py-2.5 rounded-2xl border border-slate-700 shadow-inner">
            <Clock className="h-4 w-4 animate-pulse text-amber-400" />
            <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider leading-none">
                {t.timerLabel}
              </span>
              <span className="text-sm font-mono font-black text-amber-400 leading-tight">
                {formatTime(quizTimerSeconds)}
              </span>
            </div>
          </div>

          {isSubmitted ? (
            <button
              onClick={handleResetTest}
              className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-wider shadow-md flex items-center space-x-2 transition-all"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{t.retakeTest}</span>
            </button>
          ) : (
            <button
              onClick={handleFinishQuiz}
              disabled={answeredCount === 0}
              className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-black uppercase tracking-wider shadow-md flex items-center space-x-2 transition-all"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{t.submitQuiz} ({answeredCount}/{exQuestions.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* If Submitted: Show Detailed Scorecard */}
      {isSubmitted ? (
        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8 sm:p-12 text-center animate-fadeIn">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-emerald-100 text-emerald-600 mb-4 border-4 border-emerald-300">
            <Award className="h-10 w-10" />
          </div>

          <h3 className="text-3xl font-black text-slate-900 mb-2 tracking-tight uppercase">
            {t.quizCompleteTitle}
          </h3>
          <p className="text-sm font-semibold text-slate-500 mb-8">
            {t.scoreMessage.replace('{correct}', String(correctCount)).replace('{total}', String(exQuestions.length)).replace('{percent}', String(scorePercent))}
          </p>

          <div className="max-w-lg mx-auto bg-slate-50 rounded-2xl p-6 border-2 border-slate-200 mb-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
            <div>
              <span className="text-slate-400 font-black uppercase tracking-wider block mb-1">{t.totalItemsLabel}</span>
              <span className="text-xl font-black text-slate-800">{exQuestions.length}</span>
            </div>
            <div>
              <span className="text-slate-400 font-black uppercase tracking-wider block mb-1">{t.correctLabel}</span>
              <span className="text-xl font-black text-emerald-600">{correctCount}</span>
            </div>
            <div>
              <span className="text-slate-400 font-black uppercase tracking-wider block mb-1">{t.accuracyLabel}</span>
              <span className="text-xl font-black text-indigo-600">{scorePercent}%</span>
            </div>
            <div>
              <span className="text-slate-400 font-black uppercase tracking-wider block mb-1">{t.timerLabel}</span>
              <span className="text-xl font-mono font-black text-amber-600">{formatTime(quizTimerSeconds)}</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={handleResetTest}
              className="px-6 py-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-100 text-slate-800 text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2"
            >
              <RotateCcw className="h-4 w-4 text-slate-600" />
              <span>{t.tryAgain}</span>
            </button>

            <button
              onClick={onViewAnswerKey}
              className="px-6 py-3 rounded-2xl bg-yellow-400 hover:bg-yellow-500 text-slate-900 text-xs font-black uppercase tracking-wider shadow-md transition-all flex items-center space-x-2"
            >
              <Key className="h-4 w-4 text-slate-900" />
              <span>{t.reviewAnswerKey}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Test Active Question View */
        <QuestionCard
          question={currentQuestion}
          currentIndex={currentIndex}
          totalQuestions={exQuestions.length}
          userAnswer={testAnswers[currentQuestion.id]}
          onSelectAnswer={handleSelectOption}
          onNext={() => setCurrentIndex((prev) => Math.min(prev + 1, exQuestions.length - 1))}
          onPrev={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
          isBookmarked={bookmarks.includes(currentQuestion.id)}
          onToggleBookmark={onToggleBookmark}
          ttsSettings={ttsSettings}
          onUpdateTTSSettings={onUpdateTTSSettings}
          isTestMode={true}
        />
      )}
    </div>
  );
};
