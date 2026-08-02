import React from 'react';
import { EXERCISES_META } from '../data/exercisesData';
import { ExerciseId } from '../types';
import { Ear, HelpCircle, Layers, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getExerciseInstruction } from '../data/translations';

interface ExerciseSelectorProps {
  activeExerciseId: ExerciseId;
  onSelectExercise: (id: ExerciseId) => void;
  userAnswers: Record<string, string>;
  allQuestions: any[];
}

export const ExerciseSelector: React.FC<ExerciseSelectorProps> = ({
  activeExerciseId,
  onSelectExercise,
  userAnswers,
  allQuestions
}) => {
  const { language, t } = useLanguage();

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 mb-8">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-black text-slate-800 uppercase tracking-tight flex items-center space-x-2">
            <Layers className="h-5 w-5 text-indigo-600" />
            <span>{t.exerciseSelectorTitle}</span>
          </h2>
          <p className="text-xs font-semibold text-slate-400 mt-0.5">
            {t.exerciseSelectorSubtitle}
          </p>
        </div>
        <div className="hidden sm:flex items-center space-x-2 text-xs font-bold text-indigo-700 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100">
          <Ear className="h-4 w-4 text-indigo-600" />
          <span>{t.speechReady}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {EXERCISES_META.map((ex) => {
          const isSelected = activeExerciseId === ex.id;
          const exQuestions = allQuestions.filter((q) => q.exercise === ex.number && (ex.part ? q.part === ex.part : true));
          const answeredCount = exQuestions.filter((q) => !!userAnswers[q.id]).length;
          const correctCount = exQuestions.filter((q) => userAnswers[q.id] === q.correctAnswerId).length;
          const isFinished = answeredCount === ex.questionCount;
          const { subtitle, instruction } = getExerciseInstruction(ex, language);

          return (
            <button
              key={ex.id}
              id={`exercise-tab-${ex.id}`}
              onClick={() => onSelectExercise(ex.id)}
              className={`text-left p-5 rounded-2xl transition-all border-2 relative flex flex-col justify-between ${
                isSelected
                  ? 'bg-gradient-to-br from-indigo-500 to-indigo-600 text-white border-indigo-600 shadow-md transform -translate-y-0.5'
                  : 'bg-slate-50 hover:bg-white hover:border-slate-300 border-slate-200 text-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wide ${
                      isSelected ? 'bg-yellow-400 text-slate-900' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    Ex {ex.number}{ex.part || ''}
                  </span>
                  {isFinished && (
                    <span className={`flex items-center text-xs font-bold space-x-1 ${isSelected ? 'text-emerald-300' : 'text-emerald-600'}`}>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{t.done}</span>
                    </span>
                  )}
                </div>

                <h3 className={`text-sm font-black line-clamp-1 mb-1 uppercase tracking-tight ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                  {subtitle}
                </h3>
                <p className={`text-xs line-clamp-2 leading-relaxed mb-4 ${isSelected ? 'text-indigo-100' : 'text-slate-500 font-medium'}`}>
                  {instruction}
                </p>
              </div>

              <div className={`pt-3 border-t flex items-center justify-between text-xs font-bold ${
                isSelected ? 'border-indigo-400/40 text-indigo-100' : 'border-slate-200 text-slate-500'
              }`}>
                <span className="flex items-center space-x-1">
                  <HelpCircle className="h-3.5 w-3.5 opacity-80" />
                  <span>{ex.questionCount} {t.questionsCount}</span>
                </span>

                {answeredCount > 0 && (
                  <span className={`px-2 py-0.5 rounded-full font-black text-[11px] ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-indigo-100 text-indigo-800'
                  }`}>
                    {correctCount}/{answeredCount}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
