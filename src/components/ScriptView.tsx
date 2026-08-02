import React, { useState } from 'react';
import { Question, TTSSettings } from '../types';
import { EXERCISES_META } from '../data/exercisesData';
import { ttsService } from '../services/ttsService';
import { FileText, Volume2, Play, Square, Headphones, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getExerciseInstruction } from '../data/translations';

interface ScriptViewProps {
  questions: Question[];
  ttsSettings: TTSSettings;
}

export const ScriptView: React.FC<ScriptViewProps> = ({ questions, ttsSettings }) => {
  const { language, t } = useLanguage();
  const [playingId, setPlayingId] = useState<string | null>(null);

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b-2 border-slate-100 gap-3">
        <div>
          <div className="flex items-center space-x-2 text-xs font-black text-indigo-600 mb-1 uppercase tracking-wider">
            <FileText className="h-4 w-4" />
            <span>{t.scriptsTag}</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {t.scriptsTitle}
          </h2>
          <p className="text-xs font-semibold text-slate-400 mt-0.5">
            {t.scriptsDesc}
          </p>
        </div>
      </div>

      {EXERCISES_META.map((ex) => {
        const exQuestions = questions.filter((q) => q.exercise === ex.number && (ex.part ? q.part === ex.part : true));
        const { subtitle } = getExerciseInstruction(ex, language);

        return (
          <div key={ex.id} className="mt-8">
            <div className="flex items-center space-x-3 mb-4">
              <span className="bg-slate-900 text-white text-xs font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                Ex {ex.number}{ex.part || ''}
              </span>
              <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">
                {subtitle}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {exQuestions.map((q) => {
                const isPlaying = playingId === q.id;

                return (
                  <div
                    key={q.id}
                    className={`p-5 rounded-2xl border-2 transition-all ${
                      isPlaying
                        ? 'bg-indigo-50 border-indigo-500 shadow-md'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
                        Item #{q.questionNumber} · <span className="text-indigo-600 font-mono">"{q.targetWord}"</span>
                      </span>
                      <button
                        onClick={() => handlePlayAudio(q)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center space-x-1.5 uppercase tracking-wider transition-all ${
                          isPlaying
                            ? 'bg-rose-600 text-white shadow-xs'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                        }`}
                      >
                        <Volume2 className="h-4 w-4" />
                        <span>{isPlaying ? t.stop : t.listen}</span>
                      </button>
                    </div>

                    <p className="text-sm text-slate-900 font-bold leading-relaxed whitespace-pre-line bg-white p-4 rounded-xl border border-slate-200">
                      {q.script}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
