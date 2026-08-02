import React, { useState, useEffect } from 'react';
import { AppMode, ExerciseId, TTSSettings } from './types';
import { QUESTIONS_DATA } from './data/exercisesData';
import { Header } from './components/Header';
import { ExerciseSelector } from './components/ExerciseSelector';
import { QuestionCard } from './components/QuestionCard';
import { AnswerKeyView } from './components/AnswerKeyView';
import { ScriptView } from './components/ScriptView';
import { BookmarksView } from './components/BookmarksView';
import { TestModeView } from './components/TestModeView';
import { AudioSettingsModal } from './components/AudioSettingsModal';
import { Sparkles, BookOpen, Key } from 'lucide-react';

export default function App() {
  const [currentMode, setMode] = useState<AppMode>('practice');
  const [activeExerciseId, setActiveExerciseId] = useState<ExerciseId>('ex1_a');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // User state
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('lp_user_answers');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lp_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [ttsSettings, setTtsSettings] = useState<TTSSettings>({
    rate: 1.0,
    pitch: 1.0,
    voiceURI: null,
    autoPlayNext: false
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Save state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('lp_user_answers', JSON.stringify(userAnswers));
    } catch (e) {
      console.error(e);
    }
  }, [userAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('lp_bookmarks', JSON.stringify(bookmarks));
    } catch (e) {
      console.error(e);
    }
  }, [bookmarks]);

  // Filter current exercise questions
  const currentExQuestions = QUESTIONS_DATA.filter((q) => {
    if (activeExerciseId === 'ex1_a') return q.exercise === 1 && q.part === 'A';
    if (activeExerciseId === 'ex1_b') return q.exercise === 1 && q.part === 'B';
    if (activeExerciseId === 'ex2') return q.exercise === 2;
    if (activeExerciseId === 'ex3') return q.exercise === 3;
    return true;
  });

  const activeQuestion = currentExQuestions[currentQuestionIndex] || currentExQuestions[0];

  const handleSelectAnswer = (questionId: string, optionId: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  const handleToggleBookmark = (questionId: string) => {
    setBookmarks((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  };

  const handleSelectExercise = (exId: ExerciseId) => {
    setActiveExerciseId(exId);
    setCurrentQuestionIndex(0);
  };

  const handleUpdateTTSSettings = (newSettings: Partial<TTSSettings>) => {
    setTtsSettings((prev) => ({ ...prev, ...newSettings }));
  };

  // Global statistics
  const totalQuestions = QUESTIONS_DATA.length;
  const totalAnswered = Object.keys(userAnswers).length;
  const totalCorrect = QUESTIONS_DATA.filter(
    (q) => userAnswers[q.id] === q.correctAnswerId
  ).length;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans flex flex-col">
      {/* Header Bar */}
      <Header
        currentMode={currentMode}
        setMode={setMode}
        openSettings={() => setIsSettingsOpen(true)}
        totalAnswered={totalAnswered}
        totalQuestions={totalQuestions}
        totalCorrect={totalCorrect}
        bookmarkedCount={bookmarks.length}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Exercise Selector Bar (Shown in Practice Mode & Test Mode) */}
        {(currentMode === 'practice' || currentMode === 'test') && (
          <ExerciseSelector
            activeExerciseId={activeExerciseId}
            onSelectExercise={handleSelectExercise}
            userAnswers={userAnswers}
            allQuestions={QUESTIONS_DATA}
          />
        )}

        {/* View Router */}
        {currentMode === 'practice' && activeQuestion && (
          <QuestionCard
            question={activeQuestion}
            currentIndex={currentQuestionIndex}
            totalQuestions={currentExQuestions.length}
            userAnswer={userAnswers[activeQuestion.id]}
            onSelectAnswer={handleSelectAnswer}
            onNext={() =>
              setCurrentQuestionIndex((prev) =>
                Math.min(prev + 1, currentExQuestions.length - 1)
              )
            }
            onPrev={() =>
              setCurrentQuestionIndex((prev) => Math.max(prev - 1, 0))
            }
            isBookmarked={bookmarks.includes(activeQuestion.id)}
            onToggleBookmark={handleToggleBookmark}
            ttsSettings={ttsSettings}
            onUpdateTTSSettings={handleUpdateTTSSettings}
          />
        )}

        {currentMode === 'test' && (
          <TestModeView
            questions={QUESTIONS_DATA}
            activeExerciseId={activeExerciseId}
            onSelectExercise={handleSelectExercise}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            ttsSettings={ttsSettings}
            onUpdateTTSSettings={handleUpdateTTSSettings}
            onViewAnswerKey={() => setMode('answer_key')}
          />
        )}

        {currentMode === 'answer_key' && (
          <AnswerKeyView
            questions={QUESTIONS_DATA}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            ttsSettings={ttsSettings}
          />
        )}

        {currentMode === 'scripts' && (
          <ScriptView questions={QUESTIONS_DATA} ttsSettings={ttsSettings} />
        )}

        {currentMode === 'bookmarks' && (
          <BookmarksView
            questions={QUESTIONS_DATA}
            bookmarks={bookmarks}
            userAnswers={userAnswers}
            onSelectAnswer={handleSelectAnswer}
            onToggleBookmark={handleToggleBookmark}
            ttsSettings={ttsSettings}
            onUpdateTTSSettings={handleUpdateTTSSettings}
          />
        )}
      </main>

      {/* Audio Settings Modal */}
      <AudioSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={ttsSettings}
        onSaveSettings={setTtsSettings}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 border-t-4 border-yellow-400 text-xs text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="font-black text-white uppercase tracking-wider">Practice with Time, Quantity & Comparisons</span>
            <span className="text-yellow-400 font-bold">·</span>
            <span className="font-bold text-slate-300">Listening Comprehension</span>
          </div>
          <div className="font-bold text-slate-400 uppercase tracking-widest text-[11px]">
            Interactive English Listening & Practice Suite
          </div>
        </div>
      </footer>
    </div>
  );
}
